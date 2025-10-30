import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { simulationStateSchema, physicsConfigSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/simulation/state", async (req, res) => {
    try {
      const validatedState = simulationStateSchema.parse(req.body);
      await storage.saveSimulationState(validatedState);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Invalid simulation state data" });
    }
  });

  app.get("/api/simulation/state", async (_req, res) => {
    try {
      const state = await storage.getSimulationState();
      res.json(state || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve simulation state" });
    }
  });

  app.post("/api/physics/config", async (req, res) => {
    try {
      const validatedConfig = physicsConfigSchema.parse(req.body);
      await storage.savePhysicsConfig(validatedConfig);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Invalid physics config data" });
    }
  });

  app.get("/api/physics/config", async (_req, res) => {
    try {
      const config = await storage.getPhysicsConfig();
      res.json(config || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve physics config" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
