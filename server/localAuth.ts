import crypto from "crypto";
import bcrypt from "bcryptjs";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import session from "express-session";
import rateLimit from "express-rate-limit";
import connectPg from "connect-pg-simple";
import type { Express, RequestHandler } from "express";
import { fromZodError } from "zod-validation-error";
import { storage } from "./storage";
import { registerUserSchema, type PublicUser, type User } from "@shared/schema";

const BCRYPT_COST = 12;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    // What passport puts on req.user (deserializeUser returns the full DB row)
    interface User {
      id: string;
      email: string;
      passwordHash: string;
      firstName: string | null;
      lastName: string | null;
      profileImageUrl: string | null;
      createdAt: Date | null;
      updatedAt: Date | null;
    }
  }
}

export function toPublicUser(user: User): PublicUser {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
}

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      // secure cookies require HTTPS; on localhost (plain HTTP) they would
      // silently break login persistence
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: sessionTtl,
    },
  });
}

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many attempts, please try again later" },
});

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);

  if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET must be set");
  }

  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(
      { usernameField: "email" },
      async (email, password, done) => {
        try {
          const user = await storage.getUserByEmail(email.toLowerCase().trim());
          if (!user) {
            return done(null, false, { message: "Invalid email or password" });
          }
          const passwordMatches = await bcrypt.compare(password, user.passwordHash);
          if (!passwordMatches) {
            return done(null, false, { message: "Invalid email or password" });
          }
          return done(null, user);
        } catch (error) {
          return done(error);
        }
      },
    ),
  );

  passport.serializeUser((user: Express.User, done) => done(null, user.id));

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      // false (not an error) when the user no longer exists — clears the session
      done(null, user ?? false);
    } catch (error) {
      done(error);
    }
  });

  app.post("/api/auth/register", authRateLimiter, async (req, res, next) => {
    const parsed = registerUserSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromZodError(parsed.error).message });
    }

    try {
      const email = parsed.data.email.toLowerCase().trim();
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: "An account with this email already exists" });
      }

      const passwordHash = await bcrypt.hash(parsed.data.password, BCRYPT_COST);
      const user = await storage.upsertUser({
        id: crypto.randomUUID(),
        email,
        passwordHash,
        firstName: parsed.data.firstName || null,
        lastName: parsed.data.lastName || null,
      });

      req.login(user, (err) => {
        if (err) return next(err);
        res.status(201).json(toPublicUser(user));
      });
    } catch (error) {
      console.error("Error registering user:", error);
      res.status(500).json({ message: "Failed to create account" });
    }
  });

  app.post("/api/auth/login", authRateLimiter, (req, res, next) => {
    passport.authenticate(
      "local",
      (err: Error | null, user: Express.User | false) => {
        if (err) return next(err);
        if (!user) {
          return res.status(401).json({ message: "Invalid email or password" });
        }
        req.login(user, (loginErr) => {
          if (loginErr) return next(loginErr);
          res.json(toPublicUser(user));
        });
      },
    )(req, res, next);
  });

  app.post("/api/auth/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      req.session.destroy((destroyErr) => {
        if (destroyErr) return next(destroyErr);
        res.clearCookie("connect.sid");
        res.status(200).json({ message: "Logged out" });
      });
    });
  });
}

export const isAuthenticated: RequestHandler = (req, res, next) =>
  req.isAuthenticated() ? next() : res.status(401).json({ message: "Unauthorized" });
