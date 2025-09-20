import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const calculators = pgTable("calculators", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  slug: text("slug").notNull().unique(),
  icon: text("icon").notNull(),
  usageCount: integer("usage_count").default(0),
  featured: boolean("featured").default(false),
  formula: text("formula"),
  fields: jsonb("fields").notNull(), // Array of field definitions
  createdAt: timestamp("created_at").defaultNow(),
});

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  icon: text("icon").notNull(),
  description: text("description").notNull(),
  calculatorCount: integer("calculator_count").default(0),
  color: text("color").notNull(),
});

export const calculations = pgTable("calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  calculatorId: varchar("calculator_id").references(() => calculators.id).notNull(),
  inputs: jsonb("inputs").notNull(),
  result: jsonb("result").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertCalculatorSchema = createInsertSchema(calculators).omit({
  id: true,
  createdAt: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export const insertCalculationSchema = createInsertSchema(calculations).omit({
  id: true,
  timestamp: true,
});

export type InsertCalculator = z.infer<typeof insertCalculatorSchema>;
export type Calculator = typeof calculators.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;
export type InsertCalculation = z.infer<typeof insertCalculationSchema>;
export type Calculation = typeof calculations.$inferSelect;

// Field types for calculator forms
export type CalculatorField = {
  id: string;
  label: string;
  type: 'number' | 'select' | 'text';
  placeholder?: string;
  options?: { value: string; label: string }[];
  unit?: string;
  required?: boolean;
  min?: number;
  max?: number;
};
