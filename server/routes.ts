import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { rulesEngine } from "./rules-engine";
import { assessmentRequestSchema } from "@shared/schema";
import { initializeDatabase } from "./db";

export async function registerRoutes(app: Express): Promise<Server> {
  await initializeDatabase();

  app.post("/api/recommend", async (req: Request, res: Response) => {
    try {
      const validatedData = assessmentRequestSchema.parse(req.body);

      const assessment = await storage.createAssessment({
        userId: null,
        goal: validatedData.goal,
        trainingDays: validatedData.trainingDays,
        sleepHours: validatedData.sleepHours.toString(),
        dietPreference: validatedData.dietPreference,
        caffeineTolerance: validatedData.caffeineTolerance,
        budget: validatedData.budget,
        experience: validatedData.experience,
      });

      const plan = rulesEngine.generateRecommendations(validatedData);

      const products = await storage.getProducts();
      
      const supplementsWithProducts = await Promise.all(
        plan.supplements.map(async (supplement) => {
          const categoryProducts = products.filter(
            p => p.category === supplement.category
          );
          
          const selectedProduct = categoryProducts[0];
          
          if (!selectedProduct) {
            return {
              ...supplement,
              productId: null,
              price: null,
              store: null,
              affiliateLink: null,
            };
          }

          const affiliateLink = await storage.getAffiliateLink(
            selectedProduct.id,
            selectedProduct.store,
            'US'
          );

          return {
            id: supplement.id,
            name: selectedProduct.name || supplement.name,
            category: supplement.category,
            dosage: selectedProduct.dosageInfo || supplement.dosage,
            timing: selectedProduct.timingInfo || supplement.timing,
            benefit: selectedProduct.benefitDescription || supplement.benefit,
            productId: selectedProduct.id,
            price: selectedProduct.price ? `$${selectedProduct.price}` : null,
            store: selectedProduct.store,
            affiliateLink: affiliateLink?.affiliateUrl || `https://example.com/${selectedProduct.store}`,
          };
        })
      );

      const recommendation = await storage.createRecommendation({
        assessmentId: assessment.id,
        supplements: supplementsWithProducts,
        totalEstimatedCost: null,
        reasoning: plan.reasoning,
      });

      res.json({
        success: true,
        assessmentId: assessment.id,
        recommendationId: recommendation.id,
        plan: {
          supplements: supplementsWithProducts,
          totalSupplements: supplementsWithProducts.length,
          reasoning: plan.reasoning,
        },
      });
    } catch (error: any) {
      console.error('Error generating recommendation:', error);
      res.status(400).json({
        success: false,
        error: error.message || 'Failed to generate recommendation',
      });
    }
  });

  app.get("/api/catalog/resolve", async (req: Request, res: Response) => {
    try {
      const { slot, region = 'US' } = req.query;

      if (!slot || typeof slot !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'Missing or invalid slot parameter',
        });
      }

      const products = await storage.getProductsByCategory(slot);

      if (products.length === 0) {
        return res.status(404).json({
          success: false,
          error: `No products found for category: ${slot}`,
        });
      }

      const product = products[0];
      const affiliateLink = await storage.getAffiliateLink(
        product.id,
        product.store,
        region as string
      );

      res.json({
        success: true,
        product: {
          id: product.id,
          name: product.name,
          category: product.category,
          description: product.description,
          dosage: product.dosageInfo,
          timing: product.timingInfo,
          benefit: product.benefitDescription,
          price: product.price,
          store: product.store,
          affiliateUrl: affiliateLink?.affiliateUrl || `https://example.com/${product.store}`,
        },
      });
    } catch (error: any) {
      console.error('Error resolving catalog:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to resolve catalog',
      });
    }
  });

  app.post("/api/click", async (req: Request, res: Response) => {
    try {
      const { recommendationId, productId, affiliateLinkId, store } = req.body;

      if (!productId || !store) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: productId and store',
        });
      }

      const ipAddress = req.ip || req.headers['x-forwarded-for'] as string || 'unknown';
      const userAgent = req.headers['user-agent'] || 'unknown';

      const clickEvent = await storage.createClickEvent({
        recommendationId: recommendationId || null,
        productId,
        affiliateLinkId: affiliateLinkId || null,
        store,
        ipAddress,
        userAgent,
      });

      res.json({
        success: true,
        clickEventId: clickEvent.id,
        message: 'Click tracked successfully',
      });
    } catch (error: any) {
      console.error('Error tracking click:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to track click',
      });
    }
  });

  app.get("/api/health", (req: Request, res: Response) => {
    res.json({
      success: true,
      service: 'AI Supplement Advisor',
      status: 'healthy',
      timestamp: new Date().toISOString(),
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
