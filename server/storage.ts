import {
  type Plant,
  type InsertPlant,
  type GardenPlan,
  type InsertGardenPlan,
  type ChatMessage,
  type InsertChatMessage,
  type PhotoAnalysis,
  type InsertPhotoAnalysis,
  type PlantingSchedule,
  type InsertPlantingSchedule,
  type CareReminder,
  type InsertCareReminder,
  type GardenLayout,
  type InsertGardenLayout,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Plants
  getAllPlants(): Promise<Plant[]>;
  getPlant(id: string): Promise<Plant | undefined>;
  createPlant(plant: InsertPlant): Promise<Plant>;
  
  // Garden Plans
  getAllPlans(): Promise<GardenPlan[]>;
  getPlan(id: string): Promise<GardenPlan | undefined>;
  createPlan(plan: InsertGardenPlan): Promise<GardenPlan>;
  deletePlan(id: string): Promise<boolean>;
  
  // Chat Messages
  getAllMessages(planId?: string): Promise<ChatMessage[]>;
  createMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Photo Analysis
  getAllAnalyses(): Promise<PhotoAnalysis[]>;
  createAnalysis(analysis: InsertPhotoAnalysis): Promise<PhotoAnalysis>;
  
  // Planting Schedules
  getSchedulesByPlan(planId: string): Promise<PlantingSchedule[]>;
  createSchedule(schedule: InsertPlantingSchedule): Promise<PlantingSchedule>;
  
  // Care Reminders
  getAllReminders(planId?: string): Promise<CareReminder[]>;
  createReminder(reminder: InsertCareReminder): Promise<CareReminder>;
  updateReminder(id: string, updates: Partial<CareReminder>): Promise<CareReminder | undefined>;
  
  // Garden Layouts
  getLayoutsByPlan(planId: string): Promise<GardenLayout[]>;
  createLayout(layout: InsertGardenLayout): Promise<GardenLayout>;
}

export class MemStorage implements IStorage {
  private plants: Map<string, Plant>;
  private plans: Map<string, GardenPlan>;
  private messages: Map<string, ChatMessage>;
  private analyses: Map<string, PhotoAnalysis>;
  private schedules: Map<string, PlantingSchedule>;
  private reminders: Map<string, CareReminder>;
  private layouts: Map<string, GardenLayout>;

  constructor() {
    this.plants = new Map();
    this.plans = new Map();
    this.messages = new Map();
    this.analyses = new Map();
    this.schedules = new Map();
    this.reminders = new Map();
    this.layouts = new Map();
    
    this.seedPlants();
  }

  private seedPlants() {
    const seedPlants: InsertPlant[] = [
      {
        name: "Tomato",
        scientificName: "Solanum lycopersicum",
        category: "Fruit",
        difficulty: "Easy",
        daysToHarvest: 75,
        spacing: "24-36 inches",
        sunlight: "Full Sun",
        waterNeeds: "Moderate",
        profitPotential: "High",
        costPerPlant: 3,
        yieldPerPlant: 15,
        pricePerUnit: 4,
        season: "Spring/Summer",
        description: "Popular garden vegetable with high yields",
        careInstructions: "Water regularly, stake or cage plants, remove suckers",
      },
      {
        name: "Lettuce",
        scientificName: "Lactuca sativa",
        category: "Leafy Green",
        difficulty: "Easy",
        daysToHarvest: 45,
        spacing: "6-12 inches",
        sunlight: "Partial Shade",
        waterNeeds: "High",
        profitPotential: "Medium",
        costPerPlant: 1,
        yieldPerPlant: 1,
        pricePerUnit: 3,
        season: "Spring/Fall",
        description: "Fast-growing leafy green",
        careInstructions: "Keep soil moist, harvest outer leaves first",
      },
      {
        name: "Carrot",
        scientificName: "Daucus carota",
        category: "Root Vegetable",
        difficulty: "Medium",
        daysToHarvest: 70,
        spacing: "2-4 inches",
        sunlight: "Full Sun",
        waterNeeds: "Moderate",
        profitPotential: "Medium",
        costPerPlant: 0,
        yieldPerPlant: 1,
        pricePerUnit: 2,
        season: "Spring/Fall",
        description: "Root vegetable that grows well in loose soil",
        careInstructions: "Thin seedlings, water consistently, avoid rocky soil",
      },
      {
        name: "Bell Pepper",
        scientificName: "Capsicum annuum",
        category: "Fruit",
        difficulty: "Medium",
        daysToHarvest: 80,
        spacing: "18-24 inches",
        sunlight: "Full Sun",
        waterNeeds: "Moderate",
        profitPotential: "High",
        costPerPlant: 3,
        yieldPerPlant: 8,
        pricePerUnit: 2,
        season: "Summer",
        description: "Sweet peppers in various colors",
        careInstructions: "Warm temperatures, stake plants, regular fertilizing",
      },
      {
        name: "Cucumber",
        scientificName: "Cucumis sativus",
        category: "Fruit",
        difficulty: "Easy",
        daysToHarvest: 55,
        spacing: "12-24 inches",
        sunlight: "Full Sun",
        waterNeeds: "High",
        profitPotential: "Medium",
        costPerPlant: 2,
        yieldPerPlant: 10,
        pricePerUnit: 1,
        season: "Summer",
        description: "Prolific vine crop",
        careInstructions: "Trellis for better yields, consistent watering",
      },
      {
        name: "Zucchini",
        scientificName: "Cucurbita pepo",
        category: "Fruit",
        difficulty: "Easy",
        daysToHarvest: 50,
        spacing: "24-36 inches",
        sunlight: "Full Sun",
        waterNeeds: "Moderate",
        profitPotential: "Medium",
        costPerPlant: 2,
        yieldPerPlant: 20,
        pricePerUnit: 1,
        season: "Summer",
        description: "Fast-growing summer squash",
        careInstructions: "Harvest regularly, watch for squash bugs",
      },
    ];

    seedPlants.forEach((plant) => {
      const id = randomUUID();
      this.plants.set(id, { ...plant, id });
    });
  }

  // Plants
  async getAllPlants(): Promise<Plant[]> {
    return Array.from(this.plants.values());
  }

  async getPlant(id: string): Promise<Plant | undefined> {
    return this.plants.get(id);
  }

  async createPlant(insertPlant: InsertPlant): Promise<Plant> {
    const id = randomUUID();
    const plant: Plant = { ...insertPlant, id };
    this.plants.set(id, plant);
    return plant;
  }

  // Garden Plans
  async getAllPlans(): Promise<GardenPlan[]> {
    return Array.from(this.plans.values());
  }

  async getPlan(id: string): Promise<GardenPlan | undefined> {
    return this.plans.get(id);
  }

  async createPlan(insertPlan: InsertGardenPlan): Promise<GardenPlan> {
    const id = randomUUID();
    const plan: GardenPlan = { 
      ...insertPlan, 
      id,
      createdAt: new Date(),
    };
    this.plans.set(id, plan);
    return plan;
  }

  async deletePlan(id: string): Promise<boolean> {
    return this.plans.delete(id);
  }

  // Chat Messages
  async getAllMessages(planId?: string): Promise<ChatMessage[]> {
    const messages = Array.from(this.messages.values());
    if (planId) {
      return messages.filter((m) => m.planId === planId);
    }
    return messages;
  }

  async createMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = { 
      ...insertMessage, 
      id,
      timestamp: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  // Photo Analysis
  async getAllAnalyses(): Promise<PhotoAnalysis[]> {
    return Array.from(this.analyses.values());
  }

  async createAnalysis(insertAnalysis: InsertPhotoAnalysis): Promise<PhotoAnalysis> {
    const id = randomUUID();
    const analysis: PhotoAnalysis = { 
      ...insertAnalysis, 
      id,
      timestamp: new Date(),
    };
    this.analyses.set(id, analysis);
    return analysis;
  }

  // Planting Schedules
  async getSchedulesByPlan(planId: string): Promise<PlantingSchedule[]> {
    return Array.from(this.schedules.values()).filter((s) => s.planId === planId);
  }

  async createSchedule(insertSchedule: InsertPlantingSchedule): Promise<PlantingSchedule> {
    const id = randomUUID();
    const schedule: PlantingSchedule = { ...insertSchedule, id };
    this.schedules.set(id, schedule);
    return schedule;
  }

  // Care Reminders
  async getAllReminders(planId?: string): Promise<CareReminder[]> {
    const reminders = Array.from(this.reminders.values());
    if (planId) {
      return reminders.filter((r) => r.planId === planId);
    }
    return reminders;
  }

  async createReminder(insertReminder: InsertCareReminder): Promise<CareReminder> {
    const id = randomUUID();
    const reminder: CareReminder = { ...insertReminder, id };
    this.reminders.set(id, reminder);
    return reminder;
  }

  async updateReminder(id: string, updates: Partial<CareReminder>): Promise<CareReminder | undefined> {
    const reminder = this.reminders.get(id);
    if (!reminder) return undefined;
    
    const updated = { ...reminder, ...updates };
    this.reminders.set(id, updated);
    return updated;
  }

  // Garden Layouts
  async getLayoutsByPlan(planId: string): Promise<GardenLayout[]> {
    return Array.from(this.layouts.values()).filter((l) => l.planId === planId);
  }

  async createLayout(insertLayout: InsertGardenLayout): Promise<GardenLayout> {
    const id = randomUUID();
    const layout: GardenLayout = { ...insertLayout, id };
    this.layouts.set(id, layout);
    return layout;
  }
}

export const storage = new MemStorage();
