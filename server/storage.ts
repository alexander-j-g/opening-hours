import {
  users,
  spaces,
  bookings,
  type User,
  type UpsertUser,
  type Space,
  type InsertSpace,
  type Booking,
  type InsertBooking,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Spaces
  getSpaces(): Promise<Space[]>;
  getSpace(id: number): Promise<Space | undefined>;
  createSpace(space: InsertSpace): Promise<Space>;
  updateSpace(id: number, space: Partial<InsertSpace>): Promise<Space | undefined>;
  deleteSpace(id: number): Promise<boolean>;

  // Bookings
  getBookings(): Promise<Booking[]>;
  getBookingsBySpace(spaceId: number): Promise<Booking[]>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: number, booking: Partial<InsertBooking>): Promise<Booking | undefined>;
  deleteBooking(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Spaces
  async getSpaces(): Promise<Space[]> {
    return await db.select().from(spaces).where(eq(spaces.isVisible, true));
  }

  async getSpace(id: number): Promise<Space | undefined> {
    const [space] = await db.select().from(spaces).where(eq(spaces.id, id));
    return space || undefined;
  }

  async createSpace(insertSpace: InsertSpace): Promise<Space> {
    const [space] = await db
      .insert(spaces)
      .values(insertSpace)
      .returning();
    return space;
  }

  async updateSpace(id: number, data: Partial<InsertSpace & { images?: string[]; isVisible?: boolean }>): Promise<Space | undefined> {
    const updateData: any = {
      ...data,
      updatedAt: new Date()
    };

    // Handle images array
    if (data.images) {
      updateData.images = JSON.stringify(data.images);
    }

    const [space] = await db
      .update(spaces)
      .set(updateData)
      .where(eq(spaces.id, id))
      .returning();

    if (space && space.images) {
      return {
        ...space,
        images: JSON.parse(space.images as string)
      };
    }

    return space || undefined;
  }

  async deleteSpace(id: number): Promise<boolean> {
    const result = await db.delete(spaces).where(eq(spaces.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return await db.select().from(bookings);
  }

  async getBookingsBySpace(spaceId: number): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.spaceId, spaceId));
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return await db
      .select({
        id: bookings.id,
        spaceId: bookings.spaceId,
        userId: bookings.userId,
        date: bookings.date,
        startTime: bookings.startTime,
        endTime: bookings.endTime,
        numberOfPeople: bookings.numberOfPeople,
        description: bookings.description,
        personalMessage: bookings.personalMessage,
        status: bookings.status,
        createdAt: bookings.createdAt,
        space: {
          id: spaces.id,
          name: spaces.name,
          address: spaces.address,
        }
      })
      .from(bookings)
      .leftJoin(spaces, eq(bookings.spaceId, spaces.id))
      .where(eq(bookings.userId, userId))
      .orderBy(bookings.createdAt);
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const [booking] = await db
      .insert(bookings)
      .values(insertBooking)
      .returning();
    return booking;
  }

  async updateBooking(id: number, updateBooking: Partial<InsertBooking>): Promise<Booking | undefined> {
    const [booking] = await db
      .update(bookings)
      .set(updateBooking)
      .where(eq(bookings.id, id))
      .returning();
    return booking || undefined;
  }

  async deleteBooking(id: number): Promise<boolean> {
    const result = await db.delete(bookings).where(eq(bookings.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
}

export const storage = new DatabaseStorage();

// Seed data for Vienna spaces
export async function seedDatabase() {
  try {
    // Check if spaces already exist
    const existingSpaces = await storage.getSpaces();
    if (existingSpaces.length > 0) {
      return; // Already seeded
    }

    const sampleSpaces: InsertSpace[] = [
      {
        name: "Creative Studio Naschmarkt",
        address: "Linke Wienzeile 40, 1060 Wien",
        lat: "48.1979",
        lng: "16.3648",
        images: ["studio1.jpg", "studio2.jpg"],
        availability: {
          dates: ["2024-01-15", "2024-01-16", "2024-01-17"],
          hours: "9:00-18:00"
        },
        isVisible: true,
        categories: {
          powerSupply: "standard",
          waterAccess: "basic-tap",
          internetConnectivity: "high-speed-fiber",
          heatingCooling: "climate-controlled",
          flooringType: "wood",
          loadingAccess: "street-level",
          layout: "open-plan",
          privacyLevel: "semi-private",
          acousticProperties: "standard",
          noiseLevel: "moderate",
          foodPreparation: "basic-prep",
          publicAccess: "private-events-only",
          assemblyWork: "light-assembly",
          parking: "street",
          security: "basic-locks",
          storage: "minimal",
          wasteDisposal: "standard-bins",
          size: "85"
        },
        description: "Bright creative space perfect for workshops, photoshoots, and small events. Features natural lighting and modern amenities."
      },
      {
        name: "Warehouse Prater",
        address: "Prater 50, 1020 Wien",
        lat: "48.2089",
        lng: "16.3947",
        images: ["warehouse1.jpg", "warehouse2.jpg"],
        availability: {
          dates: ["2024-01-15", "2024-01-16", "2024-01-18"],
          hours: "8:00-20:00"
        },
        categories: {
          powerSupply: "three-phase",
          waterAccess: "basic-tap",
          internetConnectivity: "basic-wifi",
          heatingCooling: "basic",
          flooringType: "concrete",
          loadingAccess: "loading-dock",
          layout: "open-plan",
          privacyLevel: "private",
          acousticProperties: "echo-prone",
          noiseLevel: "loud-music",
          foodPreparation: "none",
          publicAccess: "private-events-only",
          assemblyWork: "heavy-work",
          parking: "dedicated-spots",
          security: "security-cameras",
          storage: "dedicated-areas",
          wasteDisposal: "commercial-waste"
        },
        description: "Large industrial space ideal for exhibitions, productions, and events requiring significant space and equipment."
      },
      {
        name: "Meeting Room Stephansplatz",
        address: "Stephansplatz 1, 1010 Wien",
        lat: "48.2083",
        lng: "16.3731",
        images: ["meeting1.jpg", "meeting2.jpg"],
        availability: {
          dates: ["2024-01-15", "2024-01-17", "2024-01-19"],
          hours: "9:00-17:00"
        },
        categories: {
          powerSupply: "standard",
          waterAccess: "full-facilities",
          internetConnectivity: "high-speed-fiber",
          heatingCooling: "climate-controlled",
          flooringType: "carpet",
          loadingAccess: "stairs-only",
          layout: "divided-rooms",
          privacyLevel: "private",
          acousticProperties: "soundproof",
          noiseLevel: "quiet-only",
          foodPreparation: "basic-prep",
          publicAccess: "private-events-only",
          assemblyWork: "none",
          parking: "none",
          security: "alarm-system",
          storage: "minimal",
          wasteDisposal: "recycling"
        },
        description: "Professional meeting space in the heart of Vienna, perfect for business meetings and small conferences."
      },
      {
        name: "Art Gallery Museumsquartier",
        address: "Museumsplatz 1, 1070 Wien",
        lat: "48.2034",
        lng: "16.3592",
        images: ["gallery1.jpg", "gallery2.jpg"],
        availability: {
          dates: ["2024-01-16", "2024-01-18", "2024-01-20"],
          hours: "10:00-18:00"
        },
        categories: {
          powerSupply: "standard",
          waterAccess: "basic-tap",
          internetConnectivity: "basic-wifi",
          heatingCooling: "climate-controlled",
          flooringType: "wood",
          loadingAccess: "street-level",
          layout: "divided-rooms",
          privacyLevel: "semi-private",
          acousticProperties: "standard",
          noiseLevel: "quiet-only",
          foodPreparation: "none",
          publicAccess: "walk-in-customers",
          assemblyWork: "light-assembly",
          parking: "street",
          security: "security-cameras",
          storage: "dedicated-areas",
          wasteDisposal: "recycling"
        },
        description: "Contemporary gallery space perfect for art exhibitions, cultural events, and presentations."
      },
      {
        name: "Workshop Space Mariahilf",
        address: "Mariahilfer Strasse 50, 1060 Wien",
        lat: "48.1983",
        lng: "16.3538",
        images: ["workshop1.jpg", "workshop2.jpg"],
        availability: {
          dates: ["2024-01-15", "2024-01-17", "2024-01-19"],
          hours: "8:00-18:00"
        },
        categories: {
          powerSupply: "high-voltage",
          waterAccess: "full-facilities",
          internetConnectivity: "basic-wifi",
          heatingCooling: "basic",
          flooringType: "concrete",
          loadingAccess: "street-level",
          layout: "open-plan",
          privacyLevel: "private",
          acousticProperties: "standard",
          noiseLevel: "moderate",
          foodPreparation: "basic-prep",
          publicAccess: "private-events-only",
          assemblyWork: "heavy-work",
          parking: "street",
          security: "basic-locks",
          storage: "dedicated-areas",
          wasteDisposal: "standard-bins"
        },
        description: "Well-equipped workshop space with tools and equipment for hands-on projects and manufacturing."
      },
      {
        name: "Conference Center Schönbrunn",
        address: "Schönbrunner Schloßstraße 47, 1130 Wien",
        lat: "48.1856",
        lng: "16.3122",
        images: ["conference1.jpg", "conference2.jpg"],
        availability: {
          dates: ["2024-01-16", "2024-01-18", "2024-01-20"],
          hours: "9:00-17:00"
        },
        categories: {
          powerSupply: "standard",
          waterAccess: "full-facilities",
          internetConnectivity: "high-speed-fiber",
          heatingCooling: "climate-controlled",
          flooringType: "carpet",
          loadingAccess: "street-level",
          layout: "multiple-levels",
          privacyLevel: "private",
          acousticProperties: "soundproof",
          noiseLevel: "quiet-only",
          foodPreparation: "commercial-kitchen",
          publicAccess: "private-events-only",
          assemblyWork: "none",
          parking: "dedicated-spots",
          security: "security-cameras",
          storage: "minimal",
          wasteDisposal: "recycling"
        },
        description: "Elegant conference center near Schönbrunn Palace, ideal for corporate events and large meetings."
      },
      {
        name: "Rooftop Terrace Innere Stadt",
        address: "Graben 15, 1010 Wien",
        lat: "48.2085",
        lng: "16.3704",
        images: ["rooftop1.jpg", "rooftop2.jpg"],
        availability: {
          dates: ["2024-01-15", "2024-01-17", "2024-01-19"],
          hours: "10:00-22:00"
        },
        categories: {
          powerSupply: "standard",
          waterAccess: "basic-tap",
          internetConnectivity: "basic-wifi",
          heatingCooling: "none",
          flooringType: "industrial",
          loadingAccess: "stairs-only",
          layout: "open-plan",
          privacyLevel: "street-facing",
          acousticProperties: "echo-prone",
          noiseLevel: "moderate",
          foodPreparation: "basic-prep",
          publicAccess: "private-events-only",
          assemblyWork: "light-assembly",
          parking: "none",
          security: "basic-locks",
          storage: "none",
          wasteDisposal: "standard-bins"
        },
        description: "Beautiful rooftop terrace with stunning views of Vienna's city center, perfect for outdoor events."
      },
      {
        name: "Dance Studio Leopoldstadt",
        address: "Taborstraße 25, 1020 Wien",
        lat: "48.2168",
        lng: "16.3778",
        images: ["dance1.jpg", "dance2.jpg"],
        availability: {
          dates: ["2024-01-16", "2024-01-18", "2024-01-20"],
          hours: "6:00-22:00"
        },
        categories: {
          powerSupply: "standard",
          waterAccess: "full-facilities",
          internetConnectivity: "high-speed-fiber",
          heatingCooling: "climate-controlled",
          flooringType: "wood",
          loadingAccess: "street-level",
          layout: "open-plan",
          privacyLevel: "private",
          acousticProperties: "soundproof",
          noiseLevel: "loud-music",
          foodPreparation: "none",
          publicAccess: "private-events-only",
          assemblyWork: "none",
          parking: "street",
          security: "alarm-system",
          storage: "minimal",
          wasteDisposal: "standard-bins"
        },
        description: "Professional dance studio with mirrors, sound system, and climate control for dance classes and rehearsals."
      },
      {
        name: "Coworking Space Wieden",
        address: "Wiedner Hauptstraße 32, 1040 Wien",
        lat: "48.1975",
        lng: "16.3664",
        images: ["coworking1.jpg", "coworking2.jpg"],
        availability: {
          dates: ["2024-01-15", "2024-01-16", "2024-01-17"],
          hours: "24/7"
        },
        categories: {
          powerSupply: "standard",
          waterAccess: "full-facilities",
          internetConnectivity: "high-speed-fiber",
          heatingCooling: "climate-controlled",
          flooringType: "carpet",
          loadingAccess: "street-level",
          layout: "divided-rooms",
          privacyLevel: "semi-private",
          acousticProperties: "standard",
          noiseLevel: "quiet-only",
          foodPreparation: "commercial-kitchen",
          publicAccess: "private-events-only",
          assemblyWork: "none",
          parking: "street",
          security: "security-cameras",
          storage: "minimal",
          wasteDisposal: "recycling"
        },
        description: "Modern coworking space with flexible desk arrangements, meeting rooms, and all business amenities."
      },
      {
        name: "Event Hall Alsergrund",
        address: "Währinger Straße 12, 1090 Wien",
        lat: "48.2208",
        lng: "16.3564",
        images: ["hall1.jpg", "hall2.jpg"],
        availability: {
          dates: ["2024-01-18", "2024-01-19", "2024-01-20"],
          hours: "18:00-02:00"
        },
        categories: {
          powerSupply: "three-phase",
          waterAccess: "full-facilities",
          internetConnectivity: "high-speed-fiber",
          heatingCooling: "climate-controlled",
          flooringType: "wood",
          loadingAccess: "loading-dock",
          layout: "open-plan",
          privacyLevel: "private",
          acousticProperties: "soundproof",
          noiseLevel: "loud-music",
          foodPreparation: "commercial-kitchen",
          publicAccess: "walk-in-customers",
          assemblyWork: "light-assembly",
          parking: "dedicated-spots",
          security: "security-cameras",
          storage: "dedicated-areas",
          wasteDisposal: "commercial-waste"
        },
        description: "Large event hall perfect for parties, concerts, and celebrations with full catering facilities."
      }
    ];

    for (const space of sampleSpaces) {
      await storage.createSpace(space);
    }

    console.log("Database seeded with sample spaces");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}