import { users, spaces, bookings, newsletters, inquiries, type Inquiry, type InquiryInput, type User, type UpsertUser, type Space, type InsertSpace, type Booking, type InsertBooking, type Newsletter, type InsertNewsletter } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Spaces
  getSpaces(): Promise<Space[]>;
  getSpace(id: number): Promise<Space | undefined>;
  createSpace(space: InsertSpace & { userId: string }): Promise<Space>;
  updateSpace(id: number, space: Partial<InsertSpace>): Promise<Space | undefined>;
  deleteSpace(id: number): Promise<boolean>;

  // Bookings
  getBookings(): Promise<Booking[]>;
  getBookingsBySpace(spaceId: number): Promise<Booking[]>;
  getBookingsByUser(userId: string): Promise<any[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking & { userId: string }): Promise<Booking>;
  updateBooking(id: number, booking: Partial<InsertBooking>): Promise<Booking | undefined>;
  deleteBooking(id: number): Promise<boolean>;

  // Newsletter
  createNewsletterSubscription(email: string): Promise<Newsletter>;

  // Landing page requests
  createInquiry(inquiry: InquiryInput): Promise<Inquiry>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = await this.getUser(userData.id);
    
    if (existingUser) {
      const [user] = await db
        .update(users)
        .set({
          ...userData,
          updatedAt: new Date(),
        })
        .where(eq(users.id, userData.id))
        .returning();
      return user;
    }

    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  // Spaces
  async getSpaces(): Promise<Space[]> {
    return await db.select().from(spaces);
  }

  async getSpace(id: number): Promise<Space | undefined> {
    const [space] = await db.select().from(spaces).where(eq(spaces.id, id));
    return space || undefined;
  }

  async createSpace(insertSpace: InsertSpace & { userId: string }): Promise<Space> {
    const [space] = await db
      .insert(spaces)
      .values(insertSpace)
      .returning();
    return space;
  }

  async updateSpace(id: number, data: Partial<InsertSpace>): Promise<Space | undefined> {
    const [space] = await db
      .update(spaces)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(spaces.id, id))
      .returning();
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

  async getBookingsByUser(userId: string): Promise<any[]> {
    return await db
      .select({
        id: bookings.id,
        spaceId: bookings.spaceId,
        date: bookings.date,
        startTime: bookings.startTime,
        endTime: bookings.endTime,
        numberOfPeople: bookings.numberOfPeople,
        description: bookings.description,
        personalMessage: bookings.personalMessage,
        equipment: bookings.equipment,
        status: bookings.status,
        totalPrice: bookings.totalPrice,
        createdAt: bookings.createdAt,
        updatedAt: bookings.updatedAt,
        space: {
          id: spaces.id,
          name: spaces.name,
          address: spaces.address,
          pricePerHour: spaces.pricePerHour,
        },
      })
      .from(bookings)
      .innerJoin(spaces, eq(bookings.spaceId, spaces.id))
      .where(eq(bookings.userId, userId))
      .orderBy(bookings.createdAt);
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async createBooking(insertBooking: InsertBooking & { userId: string }): Promise<Booking> {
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

  async createNewsletterSubscription(email: string): Promise<Newsletter> {
    const [newsletter] = await db
      .insert(newsletters)
      .values({ email })
      .returning();
    return newsletter;
  }

  // Landing page requests
  async createInquiry(inquiry: InquiryInput): Promise<Inquiry> {
    const [created] = await db.insert(inquiries).values(inquiry).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();

// Simple seed function
export async function seedDatabase() {
  try {
    // Check if spaces already exist
    const existingSpaces = await storage.getSpaces();
    if (existingSpaces.length > 0) {
      console.log("Database already contains spaces");
      return; // Already seeded
    }

    console.log("No spaces found - database is ready for new data");
  } catch (error) {
    console.error("Error checking database:", error);
  }
}