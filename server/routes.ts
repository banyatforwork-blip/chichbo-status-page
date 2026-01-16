import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // GET Profile
  app.get(api.profile.get.path, async (req, res) => {
    const profile = await storage.getProfile();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(profile);
  });

  // UPDATE Profile
  app.patch(api.profile.update.path, async (req, res) => {
    try {
      const existing = await storage.getProfile();
      if (!existing) {
        return res.status(404).json({ message: "Profile not found" });
      }

      const input = api.profile.update.input.parse(req.body);
      const updated = await storage.updateProfile(existing.id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Initialize seed data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getProfile();
  if (!existing) {
    await storage.createProfile({
      discordId: "94490510688792576", // Default to Phineas (Lanyard creator) for demo
      displayName: "chichbo",
      bio: "Welcome to my digital space. I'm a developer and designer passionate about creating beautiful, functional web experiences. Check out my status above to see what I'm up to on Discord!",
      socialLinks: [
        { title: "GitHub", url: "https://github.com", icon: "Github" },
        { title: "Twitter", url: "https://twitter.com", icon: "Twitter" },
        { title: "Discord", url: "https://discord.com", icon: "MessageCircle" } // Using generic icon
      ],
      projects: [
        { title: "Project Alpha", description: "A revolutionary new way to manage tasks.", url: "#" },
        { title: "Beta Design", description: "Design system for the modern web.", url: "#" }
      ],
      backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    });
    console.log("Seeded default profile");
  }
}
