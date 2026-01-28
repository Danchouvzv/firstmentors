import { useSupabase, isSupabaseInitialized } from '../supabase';
import type { Database } from '../supabaseTypes';

export type Profile = Database['public']['Tables']['profiles']['Row'];

interface AuthState {
  user: any | null;
  session: any | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

/**
 * Authentication Service
 * Handles user auth, profile management, and session management
 */

export const authService = {
  /**
   * Initialize auth listener
   */
  onAuthStateChanged(callback: (state: AuthState) => void) {
    const supabase = useSupabase();
    if (!supabase) {
      callback({
        user: null,
        session: null,
        isLoading: false,
        isAuthenticated: false,
      });
      return () => {};
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        callback({
          user: session?.user || null,
          session,
          isLoading: false,
          isAuthenticated: !!session,
        });
      }
    );

    return () => subscription?.unsubscribe();
  },

  /**
   * Get current session
   */
  async getSession() {
    const supabase = useSupabase();
    if (!supabase) return null;

    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  /**
   * Sign up with email and password
   */
  async signUp(email: string, password: string) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    return supabase.auth.signUp({ email, password });
  },

  /**
   * Sign in with email and password
   */
  async signIn(email: string, password: string) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    return supabase.auth.signInWithPassword({ email, password });
  },

  /**
   * Sign in with OAuth provider
   */
  async signInWithOAuth(provider: 'google' | 'github' | 'discord') {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    return supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}`,
      },
    });
  },

  /**
   * Sign out
   */
  async signOut() {
    const supabase = useSupabase();
    if (!supabase) return;

    return supabase.auth.signOut();
  },

  /**
   * Get user profile
   */
  async getProfile(userId: string): Promise<Profile | null> {
    const supabase = useSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }

    return data;
  },

  /**
   * Update user profile
   */
  async updateProfile(userId: string, updates: Partial<Profile>) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Create user profile (called after signup)
   */
  async createProfile(userId: string, profile: Database['public']['Tables']['profiles']['Insert']) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        ...profile,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get public profiles (without email)
   */
  async getPublicProfiles() {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('public_profiles')
      .select('*');

    if (error) {
      console.error('Error fetching public profiles:', error);
      return [];
    }

    return data || [];
  },
};
