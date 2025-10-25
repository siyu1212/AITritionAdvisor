import { supabase, isSupabaseConfigured } from "./db";
import { randomUUID } from "crypto";
import type {
  User,
  InsertUser,
  Assessment,
  InsertAssessment,
  Recommendation,
  InsertRecommendation,
  Product,
  InsertProduct,
  AffiliateLink,
  InsertAffiliateLink,
  ClickEvent,
  InsertClickEvent,
} from "@shared/schema";

export interface IStorage {
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getAssessment(id: string): Promise<Assessment | undefined>;
  
  createRecommendation(recommendation: InsertRecommendation): Promise<Recommendation>;
  getRecommendation(id: string): Promise<Recommendation | undefined>;
  getRecommendationsByAssessment(assessmentId: string): Promise<Recommendation[]>;
  
  getProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getAffiliateLink(productId: string, store: string, region?: string): Promise<AffiliateLink | undefined>;
  createAffiliateLink(link: InsertAffiliateLink): Promise<AffiliateLink>;
  
  createClickEvent(event: InsertClickEvent): Promise<ClickEvent>;
}

export class SupabaseStorage implements IStorage {
  private checkSupabase() {
    if (!supabase) {
      throw new Error('Supabase not configured. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Replit Secrets.');
    }
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('users')
      .insert(insertUser)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create user: ${error.message}`);
    return data;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('users')
      .select()
      .eq('email', email)
      .single();
    
    if (error) return undefined;
    return data;
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('assessments')
      .insert(insertAssessment)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create assessment: ${error.message}`);
    return data;
  }

  async getAssessment(id: string): Promise<Assessment | undefined> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('assessments')
      .select()
      .eq('id', id)
      .single();
    
    if (error) return undefined;
    return data;
  }

  async createRecommendation(insertRecommendation: InsertRecommendation): Promise<Recommendation> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('recommendations')
      .insert(insertRecommendation)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create recommendation: ${error.message}`);
    return data;
  }

  async getRecommendation(id: string): Promise<Recommendation | undefined> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('recommendations')
      .select()
      .eq('id', id)
      .single();
    
    if (error) return undefined;
    return data;
  }

  async getRecommendationsByAssessment(assessmentId: string): Promise<Recommendation[]> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('recommendations')
      .select()
      .eq('assessment_id', assessmentId);
    
    if (error) return [];
    return data || [];
  }

  async getProducts(): Promise<Product[]> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('products')
      .select()
      .eq('in_stock', 1);
    
    if (error) return [];
    return data || [];
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('products')
      .select()
      .eq('category', category)
      .eq('in_stock', 1);
    
    if (error) return [];
    return data || [];
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('products')
      .insert(insertProduct)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create product: ${error.message}`);
    return data;
  }

  async getAffiliateLink(productId: string, store: string, region: string = 'US'): Promise<AffiliateLink | undefined> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('affiliate_links')
      .select()
      .eq('product_id', productId)
      .eq('store', store)
      .eq('region', region)
      .single();
    
    if (error) return undefined;
    return data;
  }

  async createAffiliateLink(insertLink: InsertAffiliateLink): Promise<AffiliateLink> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('affiliate_links')
      .insert(insertLink)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create affiliate link: ${error.message}`);
    return data;
  }

  async createClickEvent(insertEvent: InsertClickEvent): Promise<ClickEvent> {
    this.checkSupabase();
    const { data, error } = await supabase!
      .from('click_events')
      .insert(insertEvent)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create click event: ${error.message}`);
    return data;
  }
}

export const storage = new SupabaseStorage();
