import { db } from "./db";
import { profile, type Profile, type InsertProfile, type UpdateProfileRequest } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  updateProfile(id: number, updates: UpdateProfileRequest): Promise<Profile>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(): Promise<Profile | undefined> {
    const [existing] = await db.select().from(profile).limit(1);
    return existing;
  }

  async createProfile(insertProfile: InsertProfile): Promise<Profile> {
    const [newProfile] = await db.insert(profile).values(insertProfile).returning();
    return newProfile;
  }

  async updateProfile(id: number, updates: UpdateProfileRequest): Promise<Profile> {
    const [updated] = await db.update(profile)
      .set(updates)
      .where(eq(profile.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
