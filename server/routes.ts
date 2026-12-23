import type { Express } from "express";
import { createServer, type Server } from "http";
import rateLimit from "express-rate-limit";
import { storage, seedDatabase } from "./storage";
import { setupAuth, isAuthenticated, toPublicUser } from "./localAuth";
import { insertSpaceSchema, insertBookingSchema, insertNewsletterSchema, inquirySchema } from "@shared/schema";
import { z } from "zod";
import { notifyInquiry } from "./notify";

// Applies to write endpoints that don't already sit behind the stricter
// auth rate limiter, to blunt spam/DoS against the public API.
const writeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many requests, please try again later" },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Seed database on startup
  await seedDatabase();

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      res.json(toPublicUser(user));
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Spaces endpoints
  app.get("/api/spaces", async (req, res) => {
    try {
      const spaces = await storage.getSpaces();
      res.json(spaces);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch spaces" });
    }
  });

  app.get("/api/spaces/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid space ID" });
      }

      const space = await storage.getSpace(id);
      if (!space) {
        return res.status(404).json({ error: "Space not found" });
      }

      res.json(space);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch space" });
    }
  });

  app.post("/api/spaces", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const validatedData = insertSpaceSchema.parse(req.body);
      const space = await storage.createSpace({ ...validatedData, userId: req.user!.id });
      res.status(201).json(space);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid space data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create space" });
    }
  });

  app.put("/api/spaces/:id", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid space ID" });
      }

      const existingSpace = await storage.getSpace(id);
      if (!existingSpace) {
        return res.status(404).json({ error: "Space not found" });
      }
      if (existingSpace.userId !== req.user!.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      const validatedData = insertSpaceSchema.partial().parse(req.body);
      const space = await storage.updateSpace(id, validatedData);

      res.json(space);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid space data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update space" });
    }
  });

  app.delete("/api/spaces/:id", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid space ID" });
      }

      const existingSpace = await storage.getSpace(id);
      if (!existingSpace) {
        return res.status(404).json({ error: "Space not found" });
      }
      if (existingSpace.userId !== req.user!.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      await storage.deleteSpace(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete space" });
    }
  });

  // Bookings endpoints

  // Scoped to the space's owner — booking details (personal message, price,
  // etc.) shouldn't be visible to arbitrary visitors.
  app.get("/api/bookings/space/:spaceId", isAuthenticated, async (req, res) => {
    try {
      const spaceId = parseInt(req.params.spaceId);
      if (isNaN(spaceId)) {
        return res.status(400).json({ error: "Invalid space ID" });
      }

      const space = await storage.getSpace(spaceId);
      if (!space) {
        return res.status(404).json({ error: "Space not found" });
      }
      if (space.userId !== req.user!.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      const bookings = await storage.getBookingsBySpace(spaceId);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/user", isAuthenticated, async (req, res) => {
    try {
      const userId = req.user!.id;
      const bookings = await storage.getBookingsByUser(userId);
      res.json(bookings);
    } catch (error) {
      console.error("Error fetching user bookings:", error);
      res.status(500).json({ error: "Failed to fetch user bookings" });
    }
  });

  app.get("/api/bookings/:id", isAuthenticated, async (req, res) => {
    try {
      const bookingId = parseInt(req.params.id);
      if (isNaN(bookingId)) {
        return res.status(400).json({ message: "Invalid booking ID" });
      }
      const userId = req.user!.id;
      
      const booking = await storage.getBooking(bookingId);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      
      // Check if booking belongs to user
      if (booking.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      res.json(booking);
    } catch (error) {
      console.error("Error fetching booking:", error);
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  app.post("/api/bookings", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const userId = req.user!.id;
      const validatedData = insertBookingSchema.parse(req.body);

      const booking = await storage.createBooking({
        ...validatedData,
        userId: userId
      });

      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid booking data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  app.put("/api/bookings/:id", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid booking ID" });
      }

      const existingBooking = await storage.getBooking(id);
      if (!existingBooking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      if (existingBooking.userId !== req.user!.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      const validatedData = insertBookingSchema.partial().parse(req.body);
      const booking = await storage.updateBooking(id, validatedData);

      res.json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid booking data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update booking" });
    }
  });

  app.delete("/api/bookings/:id", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid booking ID" });
      }

      const existingBooking = await storage.getBooking(id);
      if (!existingBooking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      if (existingBooking.userId !== req.user!.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      await storage.deleteBooking(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete booking" });
    }
  });

  // Image upload endpoint
  app.post("/api/spaces/:id/images", isAuthenticated, writeRateLimiter, async (req, res) => {
    try {
      const spaceId = parseInt(req.params.id);
      if (isNaN(spaceId)) {
        return res.status(400).json({ error: "Invalid space ID" });
      }

      const { imageUrl } = req.body;
      if (!imageUrl) {
        return res.status(400).json({ error: "Image URL is required" });
      }

      const space = await storage.getSpace(spaceId);
      if (!space) {
        return res.status(404).json({ error: "Space not found" });
      }
      if (space.userId !== req.user!.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      const updatedImages = [...(space.images || []), imageUrl];
      const updatedSpace = await storage.updateSpace(spaceId, { images: updatedImages });

      res.json(updatedSpace);
    } catch (error) {
      res.status(500).json({ error: "Failed to add image" });
    }
  });

  // Requests from the landing page forms
  app.post("/api/inquiries", writeRateLimiter, async (req, res) => {
    // Honeypot field: answer as usual, store nothing
    if (req.body?.website) return res.status(201).json({ ok: true });
    try {
      const inquiry = await storage.createInquiry(inquirySchema.parse(req.body));
      void notifyInquiry(inquiry);
      res.status(201).json({ ok: true });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid inquiry" });
      }
      console.error("Error storing inquiry:", error);
      res.status(500).json({ error: "Failed to store inquiry" });
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter", writeRateLimiter, async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const newsletter = await storage.createNewsletterSubscription(validatedData.email);
      res.status(201).json({ message: "Successfully subscribed to newsletter" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid email format", details: error.errors });
      }
      if ((error as { code?: string })?.code === '23505') { // PostgreSQL unique constraint error
        return res.status(409).json({ error: "Email already subscribed" });
      }
      console.error("Error creating newsletter subscription:", error);
      res.status(500).json({ error: "Failed to subscribe to newsletter" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
