import { useSupabase } from '../supabase';
import type { Database } from '../supabaseTypes';

export type Course = Database['public']['Tables']['courses']['Row'];
export type Lesson = Database['public']['Tables']['lessons']['Row'];
export type Resource = Database['public']['Tables']['resources']['Row'];
export type Ticket = Database['public']['Tables']['tickets']['Row'];
export type MentorStats = Database['public']['Tables']['mentor_stats']['Row'];
export type MentorBadge = Database['public']['Tables']['mentor_badges']['Row'];
export type UserCourseProgress = Database['public']['Tables']['user_course_progress']['Row'];
export type UserLessonProgress = Database['public']['Tables']['user_lesson_progress']['Row'];

/**
 * Database Service
 * Handles all database operations
 */

export const databaseService = {
  // ============ COURSES ============

  /**
   * Get all active courses
   */
  async getCourses() {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching courses:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Get single course
   */
  async getCourse(courseId: string) {
    const supabase = useSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .single();

    if (error) {
      console.error('Error fetching course:', error);
      return null;
    }

    return data;
  },

  // ============ LESSONS ============

  /**
   * Get lessons for a course
   */
  async getLessons(courseId: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', courseId)
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching lessons:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Get single lesson
   */
  async getLesson(lessonId: string) {
    const supabase = useSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('id', lessonId)
      .single();

    if (error) {
      console.error('Error fetching lesson:', error);
      return null;
    }

    return data;
  },

  // ============ RESOURCES ============

  /**
   * Get all active resources
   */
  async getResources() {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching resources:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Get resources by category
   */
  async getResourcesByCategory(category: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .eq('category', category)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching resources:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Upload resource metadata and log download
   */
  async logResourceDownload(resourceId: string, profileId: string) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { error } = await supabase
      .from('resource_downloads')
      .insert({
        resource_id: resourceId,
        profile_id: profileId,
      });

    if (error) throw error;
  },

  // ============ STATS & BADGES ============

  /**
   * Get mentor stats
   */
  async getMentorStats(profileId: string): Promise<MentorStats | null> {
    const supabase = useSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('mentor_stats')
      .select('*')
      .eq('profile_id', profileId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // Not found, create default
        return null;
      }
      console.error('Error fetching mentor stats:', error);
      return null;
    }

    return data;
  },

  /**
   * Update mentor stats
   */
  async updateMentorStats(profileId: string, updates: Partial<MentorStats>) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('mentor_stats')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('profile_id', profileId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get mentor badges
   */
  async getMentorBadges(profileId: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('mentor_badges')
      .select('*')
      .eq('profile_id', profileId)
      .order('earned_at', { ascending: false });

    if (error) {
      console.error('Error fetching badges:', error);
      return [];
    }

    return data || [];
  },

  // ============ COURSE PROGRESS ============

  /**
   * Get user's course progress
   */
  async getUserCourseProgress(userId: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    try {
      const session = await supabase.auth.getSession();
      const currentUserId = session?.data?.session?.user?.id;
      
      if (!currentUserId) return [];

      const { data, error } = await supabase
        .from('user_course_progress')
        .select('*')
        .eq('user_id', currentUserId);

      if (error) {
        console.error('Error fetching course progress:', error);
        return [];
      }

      return data || [];
    } catch (err) {
      console.error('Error in getUserCourseProgress:', err);
      return [];
    }
  },

  /**
   * Update course progress
   */
  async updateCourseProgress(
    profileId: string,
    courseId: string,
    progress: number
  ) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('user_course_progress')
      .upsert({
        profile_id: profileId,
        course_id: courseId,
        progress,
        last_accessed: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get lesson progress
   */
  async getUserLessonProgress(profileId: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('user_lesson_progress')
      .select('*')
      .eq('profile_id', profileId);

    if (error) {
      console.error('Error fetching lesson progress:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Update lesson progress
   */
  async updateLessonProgress(
    profileId: string,
    lessonId: string,
    updates: Partial<UserLessonProgress>
  ) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('user_lesson_progress')
      .upsert({
        profile_id: profileId,
        lesson_id: lessonId,
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // ============ TICKETS ============

  /**
   * Get user's tickets
   */
  async getUserTickets(profileId: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('tickets')
      .select('*')
      .or(`created_by.eq.${profileId},assigned_to.eq.${profileId}`)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching tickets:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Create support ticket
   */
  async createTicket(
    ticket: Database['public']['Tables']['tickets']['Insert']
  ) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('tickets')
      .insert(ticket)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Get ticket responses
   */
  async getTicketResponses(ticketId: string) {
    const supabase = useSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('ticket_responses')
      .select('*')
      .eq('ticket_id', ticketId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching responses:', error);
      return [];
    }

    return data || [];
  },

  /**
   * Add ticket response
   */
  async addTicketResponse(
    response: Database['public']['Tables']['ticket_responses']['Insert']
  ) {
    const supabase = useSupabase();
    if (!supabase) throw new Error('Supabase not initialized');

    const { data, error } = await supabase
      .from('ticket_responses')
      .insert(response)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // ============ ACTIVITY LOG ============

  /**
   * Log user activity
   */
  async logActivity(
    profileId: string,
    action: string,
    target?: string,
    details?: Record<string, any>
  ) {
    const supabase = useSupabase();
    if (!supabase) return;

    await supabase.from('activity_log').insert({
      profile_id: profileId,
      action,
      target,
      details,
    });
  },
};
