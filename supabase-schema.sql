-- AI Supplement Advisor Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Assessments table
CREATE TABLE IF NOT EXISTS assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  goal TEXT NOT NULL,
  training_days INTEGER NOT NULL,
  sleep_hours DECIMAL(3,1) NOT NULL,
  diet_preference TEXT NOT NULL,
  caffeine_tolerance TEXT NOT NULL,
  budget TEXT NOT NULL,
  experience TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id UUID NOT NULL REFERENCES assessments(id),
  supplements JSONB NOT NULL,
  total_estimated_cost DECIMAL(10,2),
  reasoning TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  dosage_info TEXT,
  timing_info TEXT,
  benefit_description TEXT,
  price DECIMAL(10,2),
  store TEXT NOT NULL,
  region TEXT DEFAULT 'US' NOT NULL,
  in_stock INTEGER DEFAULT 1 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Affiliate Links table
CREATE TABLE IF NOT EXISTS affiliate_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id),
  store TEXT NOT NULL,
  region TEXT DEFAULT 'US' NOT NULL,
  affiliate_url TEXT NOT NULL,
  commission_rate DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Click Events table
CREATE TABLE IF NOT EXISTS click_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recommendation_id UUID REFERENCES recommendations(id),
  product_id UUID NOT NULL REFERENCES products(id),
  affiliate_link_id UUID REFERENCES affiliate_links(id),
  store TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  clicked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_assessments_user_id ON assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_assessment_id ON recommendations(assessment_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_store ON products(store);
CREATE INDEX IF NOT EXISTS idx_affiliate_links_product_id ON affiliate_links(product_id);
CREATE INDEX IF NOT EXISTS idx_click_events_product_id ON click_events(product_id);
CREATE INDEX IF NOT EXISTS idx_click_events_recommendation_id ON click_events(recommendation_id);

-- Insert seed data for products
INSERT INTO products (name, category, description, dosage_info, timing_info, benefit_description, price, store, region, in_stock)
VALUES
  ('Whey Protein Isolate', 'protein', 'Premium whey protein isolate with 25g protein per serving', '25-30g per serving', 'Post-workout & Morning', 'Supports muscle recovery and growth with fast-absorbing protein. Ideal for post-workout nutrition and meeting daily protein requirements.', 29.99, 'myprotein', 'US', 1),
  ('Creatine Monohydrate', 'performance', 'Pure micronized creatine monohydrate for strength and power', '5g daily', 'Anytime (consistent daily use)', 'Enhances strength, power output, and muscle mass gains. One of the most researched and effective supplements available.', 19.99, 'amazon', 'US', 1),
  ('Pre-Workout Formula', 'energy', 'Complete pre-workout with caffeine, beta-alanine, and citrulline', '1 serving (20-30 minutes before training)', 'Pre-workout', 'Boosts energy, focus, and training performance with clinically-dosed ingredients for maximum results.', 34.99, 'myprotein', 'US', 1),
  ('Omega-3 Fish Oil', 'health', 'High-potency fish oil with EPA and DHA', '2-3g EPA+DHA daily', 'With meals', 'Supports cardiovascular health, reduces inflammation, and aids recovery. Essential fatty acids for overall wellness.', 24.99, 'iherb', 'US', 1),
  ('Vitamin D3', 'health', 'High-potency vitamin D3 for immune and bone health', '4000-5000 IU daily', 'Morning with breakfast', 'Supports immune function, bone health, and muscle recovery. Critical for overall health and performance.', 12.99, 'amazon', 'US', 1),
  ('Magnesium Glycinate', 'recovery', 'Highly absorbable magnesium for sleep and recovery', '400mg', 'Evening, 30-60 minutes before bed', 'Promotes better sleep quality, muscle relaxation, and recovery. Helps optimize rest and repair during sleep.', 18.99, 'iherb', 'US', 1),
  ('BCAAs (Branched-Chain Amino Acids)', 'recovery', '2:1:1 ratio of leucine, isoleucine, and valine', '5-10g', 'Intra-workout or between meals', 'Supports muscle protein synthesis, reduces muscle breakdown during training, and aids recovery between sessions.', 22.99, 'myprotein', 'US', 1)
ON CONFLICT DO NOTHING;

-- Insert affiliate links for the products
-- Note: Replace product IDs with actual IDs from your products table
WITH product_ids AS (
  SELECT id, name, store FROM products WHERE in_stock = 1
)
INSERT INTO affiliate_links (product_id, store, region, affiliate_url, commission_rate)
SELECT 
  id,
  store,
  'US',
  CASE store
    WHEN 'myprotein' THEN 'https://www.myprotein.com/sports-nutrition/' || LOWER(REPLACE(name, ' ', '-')) || '.html?affil=example'
    WHEN 'amazon' THEN 'https://www.amazon.com/dp/EXAMPLE?tag=example-20'
    WHEN 'iherb' THEN 'https://www.iherb.com/pr/' || LOWER(REPLACE(name, ' ', '-')) || '/12345?rcode=EXAMPLE'
  END as affiliate_url,
  CASE store
    WHEN 'myprotein' THEN 8.00
    WHEN 'amazon' THEN 4.00
    WHEN 'iherb' THEN 5.00
  END as commission_rate
FROM product_ids
ON CONFLICT DO NOTHING;
