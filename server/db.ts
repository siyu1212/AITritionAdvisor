import { createClient } from '@supabase/supabase-js';

const hasSupabaseCredentials = Boolean(
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
);

export const supabase = hasSupabaseCredentials
  ? createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )
  : null;

export const isSupabaseConfigured = () => hasSupabaseCredentials;

export async function initializeDatabase() {
  if (!supabase) {
    console.log('⚠️  Supabase not configured - running in development mode with mock data');
    console.log('   To use Supabase:');
    console.log('   1. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Replit Secrets');
    console.log('   2. Run the SQL from supabase-schema.sql in your Supabase SQL Editor');
    return;
  }

  try {
    const { data, error } = await supabase.from('products').select('id').limit(1);
    
    if (error) {
      console.error('⚠️  Database tables not found. Please run the SQL from supabase-schema.sql in your Supabase SQL Editor.');
      console.error('   Instructions:');
      console.error('   1. Go to https://app.supabase.com');
      console.error('   2. Select your project');
      console.error('   3. Go to SQL Editor');
      console.error('   4. Copy and paste the contents of supabase-schema.sql');
      console.error('   5. Click "Run" to execute the SQL');
    } else {
      console.log('✅ Database connection successful');
    }
  } catch (error) {
    console.error('Database connection error:', error);
  }
}
