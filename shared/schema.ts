import { pgTable, text, serial, integer, boolean, timestamp, decimal, jsonb, varchar, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (express-session via connect-pg-simple)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (local email/password auth; id is a UUID generated in app code)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").notNull().unique(),
  passwordHash: varchar("password_hash").notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const spaces = pgTable("spaces", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  lat: decimal("lat", { precision: 10, scale: 8 }).notNull(),
  lng: decimal("lng", { precision: 11, scale: 8 }).notNull(),
  images: text("images").array().default([]),
  availability: jsonb("availability").$type<{
    dates: string[];
    hours: string;
  }>().notNull(),
  features: jsonb("features").$type<{
    powerSupply: string;
    waterAccess: string;
    bathroom: string;
    internetConnectivity: string;
    heatingCooling: string;
    flooringType: string;
    loadingAccess: string;
    layout: string;
    privacyLevel: string;
    acousticProperties: string;
    parking: string;
    security: string;
    storage: string;
    wasteDisposal: string;
    size: string;
  }>().notNull(),
  permissions: jsonb("permissions").$type<{
    noiseLevel: string;
    foodPreparation: string;
    publicAccess: string;
    assemblyWork: string;
  }>().notNull(),
  description: text("description").notNull(),
  pricePerHour: decimal("price_per_hour", { precision: 8, scale: 3 }).notNull().default("4.333"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  userId: varchar("user_id").notNull().references(() => users.id),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  spaceId: integer("space_id").notNull().references(() => spaces.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  date: text("date").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  numberOfPeople: integer("number_of_people").notNull(),
  description: text("description").notNull(),
  personalMessage: text("personal_message"),
  equipment: text("equipment"),
  status: text("status").default("pending").notNull(),
  totalPrice: decimal("total_price", { precision: 8, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const spacesRelations = relations(spaces, ({ one, many }) => ({
  owner: one(users, {
    fields: [spaces.userId],
    references: [users.id],
  }),
  bookings: many(bookings),
}));

export const usersRelations = relations(users, ({ many }) => ({
  spaces: many(spaces),
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  space: one(spaces, {
    fields: [bookings.spaceId],
    references: [spaces.id],
  }),
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
}));

export const upsertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

// Auth payload schemas (plaintext password input — distinct from the DB row shape)
export const registerUserSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().trim().max(100).optional(),
  lastName: z.string().trim().max(100).optional(),
});

export const loginUserSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const insertSpaceSchema = createInsertSchema(spaces).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  // userId comes from the authenticated session, never from the client
  userId: true,
}).extend({
  // drizzle-zod infers jsonb $type fields imprecisely; declare them explicitly
  // so z.infer matches the column types
  availability: z.object({
    dates: z.array(z.string()),
    hours: z.string(),
  }),
  features: z.object({
    powerSupply: z.string(),
    waterAccess: z.string(),
    bathroom: z.string(),
    internetConnectivity: z.string(),
    heatingCooling: z.string(),
    flooringType: z.string(),
    loadingAccess: z.string(),
    layout: z.string(),
    privacyLevel: z.string(),
    acousticProperties: z.string(),
    parking: z.string(),
    security: z.string(),
    storage: z.string(),
    wasteDisposal: z.string(),
    size: z.string(),
  }),
  permissions: z.object({
    noiseLevel: z.string(),
    foodPreparation: z.string(),
    publicAccess: z.string(),
    assemblyWork: z.string(),
  }),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  // userId comes from the authenticated session, never from the client
  userId: true,
}).extend({
  equipment: z.string().optional(),
});

// Newsletter subscriptions table
export const newsletters = pgTable("newsletters", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertNewsletterSchema = createInsertSchema(newsletters).omit({
  id: true,
  createdAt: true,
});

// Requests from the landing page: owners, people looking for a space, pop-up invitations
export const INQUIRY_KINDS = ["owner", "seeker", "invite"] as const;

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  kind: varchar("kind", { length: 16, enum: INQUIRY_KINDS }).notNull(),
  name: text("name").notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: text("phone"),
  location: text("location"),
  timing: text("timing"),
  message: text("message"),
  language: varchar("language", { length: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Single-line fields end up in email headers, so line breaks are collapsed
const line = z.string().trim().max(200).transform(s => s.replace(/\s+/g, " "));
const optionalLine = line.transform(s => s || null).optional();

export const inquirySchema = z.object({
  kind: z.enum(INQUIRY_KINDS),
  name: line.pipe(z.string().min(1)),
  email: z.string().trim().max(200).email(),
  phone: optionalLine,
  location: optionalLine,
  timing: optionalLine,
  message: z.string().trim().max(2000).transform(s => s || null).optional(),
  language: z.enum(["de", "en", "it"]),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type Inquiry = typeof inquiries.$inferSelect;

export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type RegisterUser = z.infer<typeof registerUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
// User shape safe to send to the client (no password hash)
export type PublicUser = Omit<User, "passwordHash">;
export type InsertSpace = z.infer<typeof insertSpaceSchema>;
export type Space = typeof spaces.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type Newsletter = typeof newsletters.$inferSelect;
