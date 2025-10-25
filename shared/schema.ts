import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  goal: text("goal").notNull(),
  trainingDays: integer("training_days").notNull(),
  sleepHours: decimal("sleep_hours", { precision: 3, scale: 1 }).notNull(),
  dietPreference: text("diet_preference").notNull(),
  caffeineTolerance: text("caffeine_tolerance").notNull(),
  budget: text("budget").notNull(),
  experience: text("experience").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const recommendations = pgTable("recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assessmentId: varchar("assessment_id").notNull(),
  supplements: jsonb("supplements").notNull(),
  totalEstimatedCost: decimal("total_estimated_cost", { precision: 10, scale: 2 }),
  reasoning: text("reasoning"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description"),
  dosageInfo: text("dosage_info"),
  timingInfo: text("timing_info"),
  benefitDescription: text("benefit_description"),
  price: decimal("price", { precision: 10, scale: 2 }),
  store: text("store").notNull(),
  region: text("region").default('US').notNull(),
  inStock: integer("in_stock").default(1).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const affiliateLinks = pgTable("affiliate_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: varchar("product_id").notNull(),
  store: text("store").notNull(),
  region: text("region").default('US').notNull(),
  affiliateUrl: text("affiliate_url").notNull(),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const clickEvents = pgTable("click_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  recommendationId: varchar("recommendation_id"),
  productId: varchar("product_id").notNull(),
  affiliateLinkId: varchar("affiliate_link_id"),
  store: text("store").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  clickedAt: timestamp("clicked_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertAssessmentSchema = createInsertSchema(assessments).omit({ id: true, createdAt: true });
export const insertRecommendationSchema = createInsertSchema(recommendations).omit({ id: true, createdAt: true });
export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });
export const insertAffiliateLinkSchema = createInsertSchema(affiliateLinks).omit({ id: true, createdAt: true });
export const insertClickEventSchema = createInsertSchema(clickEvents).omit({ id: true, clickedAt: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

export type Recommendation = typeof recommendations.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;

export type AffiliateLink = typeof affiliateLinks.$inferSelect;
export type InsertAffiliateLink = z.infer<typeof insertAffiliateLinkSchema>;

export type ClickEvent = typeof clickEvents.$inferSelect;
export type InsertClickEvent = z.infer<typeof insertClickEventSchema>;

export const assessmentRequestSchema = z.object({
  goal: z.enum(['muscle-gain', 'fat-loss', 'performance', 'general-health', 'endurance']),
  trainingDays: z.number().min(0).max(7),
  sleepHours: z.number().min(3).max(12),
  dietPreference: z.enum(['omnivore', 'vegetarian', 'vegan', 'keto', 'paleo']),
  caffeineTolerance: z.enum(['low', 'medium', 'high']),
  budget: z.enum(['budget', 'moderate', 'premium']),
  experience: z.enum(['beginner', 'intermediate', 'advanced']),
  email: z.string().email().optional(),
});

export type AssessmentRequest = z.infer<typeof assessmentRequestSchema>;
