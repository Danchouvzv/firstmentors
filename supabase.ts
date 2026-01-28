import { createClient } from '@supabase/supabase-js';
import type { Database } from './supabaseTypes';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const isSupabaseDisabled = import.meta.env.VITE_DISABLE_SUPABASE === 'true';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase configuration missing. Features requiring database will be disabled.');
}

// Create Supabase client
export const supabase = !isSupabaseDisabled && supabaseUrl && supabaseAnonKey
  ? createClient<Database>(supabaseUrl, supabaseAnonKey)
  : null;

export const isSupabaseInitialized = Boolean(supabase);

// Helper function to check if Supabase is available
export const useSupabase = () => {
  if (!supabase) {
    console.warn('Supabase not initialized');
    return null;
  }
  return supabase;
};

// Initialize realtime subscription options
export const realtimeOptions = {
  event: '*' as const,
  schema: 'public' as const,
};
