import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const profile = pgTable("profile", {
  id: serial("id").primaryKey(),
  discordId: text("discord_id").notNull(),
  displayName: text("display_name").notNull(),
  bio: text("bio").notNull(),
  // Array of { title: string, url: string, icon: string }
  socialLinks: jsonb("social_links").$type<{ title: string; url: string; icon: string }[]>().notNull().default([]),
  // Array of { title: string, description: string }
  projects: jsonb("projects").$type<{ title: string; description: string; url?: string }[]>().notNull().default([]),
  backgroundImage: text("background_image").default("linear-gradient(135deg, #667eea 0%, #764ba2 100%)"),
  showStatus: text("show_status").default("true"),
});

export const insertProfileSchema = createInsertSchema(profile);
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Profile = typeof profile.$inferSelect;

export type UpdateProfileRequest = Partial<InsertProfile>;
