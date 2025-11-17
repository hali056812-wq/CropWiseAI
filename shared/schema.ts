import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Plant Recommendation Schema
export const plants = pgTable("plants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  scientificName: text("scientific_name"),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  daysToHarvest: integer("days_to_harvest").notNull(),
  spacing: text("spacing").notNull(),
  sunlight: text("sunlight").notNull(),
  waterNeeds: text("water_needs").notNull(),
  profitPotential: text("profit_potential").notNull(),
  costPerPlant: integer("cost_per_plant").notNull(),
  yieldPerPlant: integer("yield_per_plant").notNull(),
  pricePerUnit: integer("price_per_unit").notNull(),
  season: text("season").notNull(),
  description: text("description"),
  careInstructions: text("care_instructions"),
});

export const insertPlantSchema = createInsertSchema(plants).omit({
  id: true,
});

export type InsertPlant = z.infer<typeof insertPlantSchema>;
export type Plant = typeof plants.$inferSelect;

// Garden Plan Schema
export const gardenPlans = pgTable("garden_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  location: text("location").notNull(),
  zone: text("zone"),
  gardenSize: integer("garden_size").notNull(),
  goal: text("goal").notNull(),
  plantIds: text("plant_ids").array().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGardenPlanSchema = createInsertSchema(gardenPlans).omit({
  id: true,
  createdAt: true,
});

export type InsertGardenPlan = z.infer<typeof insertGardenPlanSchema>;
export type GardenPlan = typeof gardenPlans.$inferSelect;

// Chat Message Schema
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  role: text("role").notNull(),
  content: text("content").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
  planId: varchar("plan_id"),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

// Photo Analysis Schema
export const photoAnalyses = pgTable("photo_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantName: text("plant_name").notNull(),
  confidence: integer("confidence").notNull(),
  healthStatus: text("health_status").notNull(),
  issues: text("issues").array(),
  recommendations: text("recommendations").array(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertPhotoAnalysisSchema = createInsertSchema(photoAnalyses).omit({
  id: true,
  timestamp: true,
});

export type InsertPhotoAnalysis = z.infer<typeof insertPhotoAnalysisSchema>;
export type PhotoAnalysis = typeof photoAnalyses.$inferSelect;

// Planting Schedule Schema
export const plantingSchedules = pgTable("planting_schedules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  planId: varchar("plan_id").notNull(),
  plantId: varchar("plant_id").notNull(),
  plantName: text("plant_name").notNull(),
  plantingDate: timestamp("planting_date").notNull(),
  harvestDate: timestamp("harvest_date").notNull(),
  milestones: text("milestones").array(),
});

export const insertPlantingScheduleSchema = createInsertSchema(plantingSchedules).omit({
  id: true,
});

export type InsertPlantingSchedule = z.infer<typeof insertPlantingScheduleSchema>;
export type PlantingSchedule = typeof plantingSchedules.$inferSelect;

// Care Reminder Schema
export const careReminders = pgTable("care_reminders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  planId: varchar("plan_id").notNull(),
  plantName: text("plant_name").notNull(),
  taskType: text("task_type").notNull(),
  description: text("description").notNull(),
  dueDate: timestamp("due_date").notNull(),
  completed: boolean("completed").default(false),
  urgency: text("urgency").notNull(),
});

export const insertCareReminderSchema = createInsertSchema(careReminders).omit({
  id: true,
});

export type InsertCareReminder = z.infer<typeof insertCareReminderSchema>;
export type CareReminder = typeof careReminders.$inferSelect;

// Garden Layout Schema
export const gardenLayouts = pgTable("garden_layouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  planId: varchar("plan_id").notNull(),
  plantId: varchar("plant_id").notNull(),
  plantName: text("plant_name").notNull(),
  x: integer("x").notNull(),
  y: integer("y").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
});

export const insertGardenLayoutSchema = createInsertSchema(gardenLayouts).omit({
  id: true,
});

export type InsertGardenLayout = z.infer<typeof insertGardenLayoutSchema>;
export type GardenLayout = typeof gardenLayouts.$inferSelect;
