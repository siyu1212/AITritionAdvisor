import { storage } from "./storage";

export async function seedProducts() {
  try {
    const existingProducts = await storage.getProducts();
    
    if (existingProducts.length > 0) {
      console.log('✅ Products already seeded');
      return;
    }

    console.log('⚠️  No products found in database. Product seeding is handled by supabase-schema.sql');
    console.log('   Please run the SQL from supabase-schema.sql in your Supabase SQL Editor to populate products.');
    return;

    const proteinProduct = await storage.createProduct({
      name: 'Whey Protein Isolate',
      category: 'protein',
      description: 'Premium whey protein isolate with 25g protein per serving',
      dosageInfo: '25-30g per serving',
      timingInfo: 'Post-workout & Morning',
      benefitDescription: 'Supports muscle recovery and growth with fast-absorbing protein. Ideal for post-workout nutrition and meeting daily protein requirements.',
      price: '29.99',
      store: 'myprotein',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: proteinProduct.id,
      store: 'myprotein',
      region: 'US',
      affiliateUrl: 'https://www.myprotein.com/sports-nutrition/impact-whey-protein/10530943.html?affil=example',
      commissionRate: '8.00',
    });

    const creatineProduct = await storage.createProduct({
      name: 'Creatine Monohydrate',
      category: 'performance',
      description: 'Pure micronized creatine monohydrate for strength and power',
      dosageInfo: '5g daily',
      timingInfo: 'Anytime (consistent daily use)',
      benefitDescription: 'Enhances strength, power output, and muscle mass gains. One of the most researched and effective supplements available.',
      price: '19.99',
      store: 'amazon',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: creatineProduct.id,
      store: 'amazon',
      region: 'US',
      affiliateUrl: 'https://www.amazon.com/dp/B000GIQS02?tag=example-20',
      commissionRate: '4.00',
    });

    const preworkoutProduct = await storage.createProduct({
      name: 'Pre-Workout Formula',
      category: 'energy',
      description: 'Complete pre-workout with caffeine, beta-alanine, and citrulline',
      dosageInfo: '1 serving (20-30 minutes before training)',
      timingInfo: 'Pre-workout',
      benefitDescription: 'Boosts energy, focus, and training performance with clinically-dosed ingredients for maximum results.',
      price: '34.99',
      store: 'myprotein',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: preworkoutProduct.id,
      store: 'myprotein',
      region: 'US',
      affiliateUrl: 'https://www.myprotein.com/sports-nutrition/the-pre-workout/10530911.html?affil=example',
      commissionRate: '8.00',
    });

    const omega3Product = await storage.createProduct({
      name: 'Omega-3 Fish Oil',
      category: 'health',
      description: 'High-potency fish oil with EPA and DHA',
      dosageInfo: '2-3g EPA+DHA daily',
      timingInfo: 'With meals',
      benefitDescription: 'Supports cardiovascular health, reduces inflammation, and aids recovery. Essential fatty acids for overall wellness.',
      price: '24.99',
      store: 'iherb',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: omega3Product.id,
      store: 'iherb',
      region: 'US',
      affiliateUrl: 'https://www.iherb.com/pr/omega-3-fish-oil/12345?rcode=EXAMPLE',
      commissionRate: '5.00',
    });

    const vitaminDProduct = await storage.createProduct({
      name: 'Vitamin D3',
      category: 'health',
      description: 'High-potency vitamin D3 for immune and bone health',
      dosageInfo: '4000-5000 IU daily',
      timingInfo: 'Morning with breakfast',
      benefitDescription: 'Supports immune function, bone health, and muscle recovery. Critical for overall health and performance.',
      price: '12.99',
      store: 'amazon',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: vitaminDProduct.id,
      store: 'amazon',
      region: 'US',
      affiliateUrl: 'https://www.amazon.com/dp/B00GB85JR4?tag=example-20',
      commissionRate: '4.00',
    });

    const magnesiumProduct = await storage.createProduct({
      name: 'Magnesium Glycinate',
      category: 'recovery',
      description: 'Highly absorbable magnesium for sleep and recovery',
      dosageInfo: '400mg',
      timingInfo: 'Evening, 30-60 minutes before bed',
      benefitDescription: 'Promotes better sleep quality, muscle relaxation, and recovery. Helps optimize rest and repair during sleep.',
      price: '18.99',
      store: 'iherb',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: magnesiumProduct.id,
      store: 'iherb',
      region: 'US',
      affiliateUrl: 'https://www.iherb.com/pr/magnesium-glycinate/23456?rcode=EXAMPLE',
      commissionRate: '5.00',
    });

    const bcaaProduct = await storage.createProduct({
      name: 'BCAAs (Branched-Chain Amino Acids)',
      category: 'recovery',
      description: '2:1:1 ratio of leucine, isoleucine, and valine',
      dosageInfo: '5-10g',
      timingInfo: 'Intra-workout or between meals',
      benefitDescription: 'Supports muscle protein synthesis, reduces muscle breakdown during training, and aids recovery between sessions.',
      price: '22.99',
      store: 'myprotein',
      region: 'US',
      inStock: 1,
    });

    await storage.createAffiliateLink({
      productId: bcaaProduct.id,
      store: 'myprotein',
      region: 'US',
      affiliateUrl: 'https://www.myprotein.com/sports-nutrition/bcaa/10530638.html?affil=example',
      commissionRate: '8.00',
    });

    console.log('✅ Successfully seeded 7 products and affiliate links');
  } catch (error) {
    console.error('Error seeding products:', error);
  }
}
