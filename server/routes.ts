import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import {
  insertGardenPlanSchema,
  insertChatMessageSchema,
  insertPhotoAnalysisSchema,
  insertCareReminderSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Plants API
  app.get("/api/plants", async (req, res) => {
    try {
      const plants = await storage.getAllPlants();
      res.json(plants);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch plants" });
    }
  });

  app.get("/api/plants/:id", async (req, res) => {
    try {
      const plant = await storage.getPlant(req.params.id);
      if (!plant) {
        return res.status(404).json({ error: "Plant not found" });
      }
      res.json(plant);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch plant" });
    }
  });

  // Plant Recommendations API
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { location, zone, gardenSize, goal } = req.body;
      
      const allPlants = await storage.getAllPlants();
      
      let filteredPlants = [...allPlants];
      
      if (goal === "profit") {
        filteredPlants = filteredPlants.filter((p) => p.profitPotential === "High");
      } else if (goal === "sustainability") {
        filteredPlants = filteredPlants.filter((p) => p.waterNeeds !== "High");
      } else if (goal === "food-security") {
        filteredPlants = filteredPlants.filter((p) => p.yieldPerPlant > 5);
      }
      
      const sizeInSqFt = parseInt(gardenSize);
      const maxPlants = Math.floor(sizeInSqFt / 10);
      
      const recommendations = filteredPlants.slice(0, Math.min(maxPlants, 6));
      
      res.json({
        recommendations,
        totalPlants: recommendations.length,
        estimatedCost: recommendations.reduce((sum, p) => sum + p.costPerPlant, 0),
        estimatedRevenue: recommendations.reduce((sum, p) => sum + (p.yieldPerPlant * p.pricePerUnit), 0),
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  // Garden Plans API
  app.get("/api/plans", async (req, res) => {
    try {
      const plans = await storage.getAllPlans();
      res.json(plans);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch plans" });
    }
  });

  app.get("/api/plans/:id", async (req, res) => {
    try {
      const plan = await storage.getPlan(req.params.id);
      if (!plan) {
        return res.status(404).json({ error: "Plan not found" });
      }
      res.json(plan);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch plan" });
    }
  });

  app.post("/api/plans", async (req, res) => {
    try {
      const validatedData = insertGardenPlanSchema.parse(req.body);
      const plan = await storage.createPlan(validatedData);
      
      const plantIds = validatedData.plantIds;
      const baseDate = new Date();
      
      for (let i = 0; i < plantIds.length; i++) {
        const plantId = plantIds[i];
        const plant = await storage.getPlant(plantId);
        
        if (plant) {
          const plantingDate = new Date(baseDate);
          plantingDate.setDate(plantingDate.getDate() + (i * 7));
          
          const harvestDate = new Date(plantingDate);
          harvestDate.setDate(harvestDate.getDate() + plant.daysToHarvest);
          
          await storage.createSchedule({
            planId: plan.id,
            plantId: plant.id,
            plantName: plant.name,
            plantingDate,
            harvestDate,
            milestones: [
              `Germination (${Math.floor(plant.daysToHarvest * 0.1)}d)`,
              `Transplant/Thin (${Math.floor(plant.daysToHarvest * 0.3)}d)`,
              `First harvest (${plant.daysToHarvest}d)`,
            ],
          });
          
          const waterDate = new Date(plantingDate);
          waterDate.setDate(waterDate.getDate() + 3);
          await storage.createReminder({
            planId: plan.id,
            plantName: plant.name,
            taskType: "watering",
            description: `Water ${plant.name} - ${plant.waterNeeds.toLowerCase()} water needs`,
            dueDate: waterDate,
            urgency: "medium",
          });
          
          const fertilizeDate = new Date(plantingDate);
          fertilizeDate.setDate(fertilizeDate.getDate() + Math.floor(plant.daysToHarvest * 0.5));
          await storage.createReminder({
            planId: plan.id,
            plantName: plant.name,
            taskType: "fertilizing",
            description: `Apply fertilizer to ${plant.name}`,
            dueDate: fertilizeDate,
            urgency: "medium",
          });
          
          const harvestReminder = new Date(harvestDate);
          harvestReminder.setDate(harvestReminder.getDate() - 3);
          await storage.createReminder({
            planId: plan.id,
            plantName: plant.name,
            taskType: "harvesting",
            description: `${plant.name} ready to harvest soon`,
            dueDate: harvestReminder,
            urgency: "high",
          });
        }
      }
      
      res.json(plan);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid plan data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create plan" });
    }
  });

  app.delete("/api/plans/:id", async (req, res) => {
    try {
      const success = await storage.deletePlan(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Plan not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete plan" });
    }
  });

  // Chat Messages API
  app.get("/api/chat/messages", async (req, res) => {
    try {
      const planId = req.query.planId as string | undefined;
      const messages = await storage.getAllMessages(planId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  app.post("/api/chat/messages", async (req, res) => {
    try {
      const validatedData = insertChatMessageSchema.parse(req.body);
      const userMessage = await storage.createMessage(validatedData);
      
      const aiResponse = generateAIResponse(validatedData.content);
      const aiMessage = await storage.createMessage({
        role: "assistant",
        content: aiResponse,
        planId: validatedData.planId,
      });
      
      res.json({ userMessage, aiMessage });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid message data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  // Photo Analysis API
  app.post("/api/photo-analysis", async (req, res) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const mockAnalysis = {
        plantName: selectRandomPlantName(),
        confidence: 85 + Math.floor(Math.random() * 15),
        healthStatus: Math.random() > 0.3 ? "healthy" : "issues",
        issues: Math.random() > 0.3 ? [] : [
          "Early signs of leaf blight detected",
          "Some yellowing on lower leaves - possible nitrogen deficiency",
        ],
        recommendations: [
          "Continue regular watering schedule - soil should stay evenly moist",
          "Monitor for pest activity, especially aphids and whiteflies",
          "Consider adding organic mulch around the base",
          "Ensure adequate air circulation between plants",
        ],
      };
      
      const analysis = await storage.createAnalysis(mockAnalysis);
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Failed to analyze photo" });
    }
  });

  app.get("/api/photo-analysis", async (req, res) => {
    try {
      const analyses = await storage.getAllAnalyses();
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analyses" });
    }
  });

  // Planting Schedules API
  app.get("/api/schedules/:planId", async (req, res) => {
    try {
      const schedules = await storage.getSchedulesByPlan(req.params.planId);
      res.json(schedules);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch schedules" });
    }
  });

  // Care Reminders API
  app.get("/api/reminders", async (req, res) => {
    try {
      const planId = req.query.planId as string | undefined;
      const reminders = await storage.getAllReminders(planId);
      res.json(reminders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reminders" });
    }
  });

  app.post("/api/reminders", async (req, res) => {
    try {
      const validatedData = insertCareReminderSchema.parse(req.body);
      const reminder = await storage.createReminder(validatedData);
      res.json(reminder);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid reminder data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create reminder" });
    }
  });

  app.patch("/api/reminders/:id", async (req, res) => {
    try {
      const reminder = await storage.updateReminder(req.params.id, req.body);
      if (!reminder) {
        return res.status(404).json({ error: "Reminder not found" });
      }
      res.json(reminder);
    } catch (error) {
      res.status(500).json({ error: "Failed to update reminder" });
    }
  });

  // Garden Layouts API
  app.get("/api/layouts/:planId", async (req, res) => {
    try {
      const layouts = await storage.getLayoutsByPlan(req.params.planId);
      res.json(layouts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch layouts" });
    }
  });

  // Profit Forecast API
  app.get("/api/forecast/:planId", async (req, res) => {
    try {
      const plan = await storage.getPlan(req.params.planId);
      if (!plan) {
        return res.status(404).json({ error: "Plan not found" });
      }
      
      let totalCost = 0;
      let totalRevenue = 0;
      const cropBreakdown = [];
      
      for (const plantId of plan.plantIds) {
        const plant = await storage.getPlant(plantId);
        if (plant) {
          const cost = plant.costPerPlant + 10;
          const revenue = plant.yieldPerPlant * plant.pricePerUnit;
          const profit = revenue - cost;
          
          totalCost += cost;
          totalRevenue += revenue;
          
          cropBreakdown.push({
            plantName: plant.name,
            cost,
            revenue,
            profit,
            profitMargin: Math.round((profit / cost) * 100),
            yield: `${plant.yieldPerPlant} ${plant.category === "Leafy Green" ? "heads" : "lbs"}`,
          });
        }
      }
      
      const totalProfit = totalRevenue - totalCost;
      const roi = totalCost > 0 ? Math.round((totalProfit / totalCost) * 100) : 0;
      
      res.json({
        investment: totalCost,
        revenue: totalRevenue,
        profit: totalProfit,
        roi,
        cropBreakdown,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate forecast" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateAIResponse(question: string): string {
  const q = question.toLowerCase();
  
  if (q.includes("tomato")) {
    return "Tomatoes are best planted after the last frost date in your area, typically when soil temperatures reach 60°F (15°C). In most zones, this is late spring. Start seeds indoors 6-8 weeks before your last frost date, or purchase transplants. They need full sun (6-8 hours daily), consistent watering, and support structures like cages or stakes. Space plants 24-36 inches apart for good air circulation.";
  }
  
  if (q.includes("water") && (q.includes("lettuce") || q.includes("how often"))) {
    return "Lettuce needs consistent moisture to grow well. Water deeply 2-3 times per week, providing about 1-1.5 inches of water weekly. The soil should stay evenly moist but not waterlogged. Morning watering is best to prevent fungal diseases. In hot weather, you may need to water daily. Mulching helps retain moisture and keeps roots cool.";
  }
  
  if (q.includes("full sun") || (q.includes("sun") && q.includes("vegetable"))) {
    return "Excellent full-sun vegetables include tomatoes, peppers, cucumbers, squash, beans, corn, and eggplant. These plants thrive with 6-8 hours of direct sunlight daily. Root vegetables like carrots and beets also do well in full sun. Consider heat-tolerant varieties if you're in a hot climate. Good airflow between plants helps prevent disease.";
  }
  
  if (q.includes("aphid") || q.includes("pest")) {
    return "Natural aphid control methods include: 1) Spray with a strong stream of water to dislodge them, 2) Use neem oil or insecticidal soap, 3) Introduce beneficial insects like ladybugs and lacewings, 4) Plant companion plants like marigolds and nasturtiums, 5) Make a garlic or hot pepper spray. Monitor plants regularly and act quickly when you spot aphids to prevent large infestations.";
  }
  
  if (q.includes("fertiliz")) {
    return "For most vegetables, apply a balanced fertilizer (like 10-10-10) every 2-4 weeks during the growing season. Start fertilizing 2-3 weeks after transplanting. Leafy greens benefit from nitrogen-rich fertilizers, while fruiting plants (tomatoes, peppers) need more phosphorus and potassium. Organic options include compost tea, fish emulsion, and well-rotted manure. Always follow package instructions to avoid over-fertilizing.";
  }
  
  if (q.includes("harvest") || q.includes("ready")) {
    return "Harvest timing varies by crop, but here are general guidelines: Tomatoes should be fully colored but still firm; lettuce when leaves are large enough to use; carrots when tops are about 1 inch diameter; peppers when they reach full size and desired color. Many vegetables taste best when harvested young and tender. Regular harvesting encourages more production in many crops.";
  }
  
  if (q.includes("soil") || q.includes("compost")) {
    return "Good garden soil should be loose, well-draining, and rich in organic matter. Aim for a pH of 6.0-7.0 for most vegetables. Improve soil by adding 2-4 inches of compost annually. Test your soil every 2-3 years. Heavy clay soils benefit from added sand and compost; sandy soils need more organic matter to retain moisture. Crop rotation and cover crops also improve soil health over time.";
  }
  
  return "I'm here to help with all your gardening questions! I can provide advice on planting schedules, watering needs, pest control, soil preparation, companion planting, harvesting, and much more. What specific aspect of gardening would you like to know more about?";
}

function selectRandomPlantName(): string {
  const plants = [
    "Tomato Plant",
    "Bell Pepper",
    "Cucumber",
    "Lettuce",
    "Carrot",
    "Zucchini",
    "Basil",
    "Bean Plant",
  ];
  return plants[Math.floor(Math.random() * plants.length)];
}
