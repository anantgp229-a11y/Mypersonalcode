import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCalculationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all calculators
  app.get("/api/calculators", async (req, res) => {
    try {
      const calculators = await storage.getCalculators();
      res.json(calculators);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch calculators" });
    }
  });

  // Get featured calculators
  app.get("/api/calculators/featured", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 6;
      const calculators = await storage.getFeaturedCalculators(limit);
      res.json(calculators);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured calculators" });
    }
  });

  // Get popular calculators
  app.get("/api/calculators/popular", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const calculators = await storage.getPopularCalculators(limit);
      res.json(calculators);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch popular calculators" });
    }
  });

  // Search calculators
  app.get("/api/calculators/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }
      const calculators = await storage.searchCalculators(query);
      res.json(calculators);
    } catch (error) {
      res.status(500).json({ message: "Failed to search calculators" });
    }
  });

  // Get calculators by category
  app.get("/api/calculators/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const calculators = await storage.getCalculatorsByCategory(category);
      res.json(calculators);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch calculators by category" });
    }
  });

  // Get single calculator by slug
  app.get("/api/calculators/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const calculator = await storage.getCalculatorBySlug(slug);
      if (!calculator) {
        return res.status(404).json({ message: "Calculator not found" });
      }
      res.json(calculator);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch calculator" });
    }
  });

  // Increment calculator usage
  app.post("/api/calculators/:slug/use", async (req, res) => {
    try {
      const { slug } = req.params;
      const calculator = await storage.getCalculatorBySlug(slug);
      if (!calculator) {
        return res.status(404).json({ message: "Calculator not found" });
      }
      await storage.incrementUsage(calculator.id);
      res.json({ message: "Usage incremented" });
    } catch (error) {
      res.status(500).json({ message: "Failed to increment usage" });
    }
  });

  // Get all categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Get single category
  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const category = await storage.getCategory(slug);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  // Create calculation
  app.post("/api/calculations", async (req, res) => {
    try {
      const validatedData = insertCalculationSchema.parse(req.body);
      const calculation = await storage.createCalculation(validatedData);
      res.json(calculation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid calculation data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create calculation" });
    }
  });

  // Get calculation history
  app.get("/api/calculations/:calculatorId", async (req, res) => {
    try {
      const { calculatorId } = req.params;
      const limit = parseInt(req.query.limit as string) || 10;
      const calculations = await storage.getCalculationHistory(calculatorId, limit);
      res.json(calculations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch calculation history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
