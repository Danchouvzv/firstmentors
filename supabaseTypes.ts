export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          name: string | null;
          role: 'Mentor' | 'Admin';
          team_number: string | null;
          school: string | null;
          region: string | null;
          bio: string;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          name?: string | null;
          role?: 'Mentor' | 'Admin';
          team_number?: string | null;
          school?: string | null;
          region?: string | null;
          bio?: string;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          name?: string | null;
          role?: 'Mentor' | 'Admin';
          team_number?: string | null;
          school?: string | null;
          region?: string | null;
          bio?: string;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      mentor_stats: {
        Row: {
          profile_id: string;
          level: number;
          xp: number;
          next_level_xp: number;
          total_progress: number;
          attributes: {
            hardware: number;
            software: number;
            management: number;
            strategy: number;
          };
          created_at: string;
          updated_at: string;
        };
        Insert: {
          profile_id: string;
          level?: number;
          xp?: number;
          next_level_xp?: number;
          total_progress?: number;
          attributes?: {
            hardware: number;
            software: number;
            management: number;
            strategy: number;
          };
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          profile_id?: string;
          level?: number;
          xp?: number;
          next_level_xp?: number;
          total_progress?: number;
          attributes?: {
            hardware: number;
            software: number;
            management: number;
            strategy: number;
          };
          created_at?: string;
          updated_at?: string;
        };
      };
      mentor_badges: {
        Row: {
          id: string;
          profile_id: string;
          badge_id: string;
          name: string;
          description: string | null;
          icon: string | null;
          earned_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          badge_id: string;
          name: string;
          description?: string | null;
          icon?: string | null;
          earned_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          badge_id?: string;
          name?: string;
          description?: string | null;
          icon?: string | null;
          earned_at?: string;
        };
      };
      courses: {
        Row: {
          id: string;
          title: string;
          description: string;
          duration: string;
          level: 'Beginner' | 'Intermediate' | 'Advanced';
          thumbnail: string;
          created_by: string | null;
          is_active: boolean;
          order_index: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          duration: string;
          level: 'Beginner' | 'Intermediate' | 'Advanced';
          thumbnail: string;
          created_by?: string | null;
          is_active?: boolean;
          order_index?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          duration?: string;
          level?: 'Beginner' | 'Intermediate' | 'Advanced';
          thumbnail?: string;
          created_by?: string | null;
          is_active?: boolean;
          order_index?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      lessons: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          content: Record<string, any>;
          type: 'theory' | 'code' | 'practice' | 'test' | 'interactive';
          order_index: number;
          course_id: string;
          is_active: boolean;
          estimated_time: number;
          difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          content: Record<string, any>;
          type?: 'theory' | 'code' | 'practice' | 'test' | 'interactive';
          order_index?: number;
          course_id: string;
          is_active?: boolean;
          estimated_time?: number;
          difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          content?: Record<string, any>;
          type?: 'theory' | 'code' | 'practice' | 'test' | 'interactive';
          order_index?: number;
          course_id?: string;
          is_active?: boolean;
          estimated_time?: number;
          difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
          created_at?: string;
          updated_at?: string;
        };
      };
      resources: {
        Row: {
          id: string;
          title: string;
          category: 'Code' | 'Docs' | 'Hardware' | '3D Models' | 'Critical';
          description: string;
          download_url: string | null;
          language: 'Java' | 'Blocks' | 'N/A';
          type: string | null;
          size: string | null;
          version: string | null;
          author: string | null;
          uploaded_by: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          category: 'Code' | 'Docs' | 'Hardware' | '3D Models' | 'Critical';
          description: string;
          download_url?: string | null;
          language?: 'Java' | 'Blocks' | 'N/A';
          type?: string | null;
          size?: string | null;
          version?: string | null;
          author?: string | null;
          uploaded_by?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          category?: 'Code' | 'Docs' | 'Hardware' | '3D Models' | 'Critical';
          description?: string;
          download_url?: string | null;
          language?: 'Java' | 'Blocks' | 'N/A';
          type?: string | null;
          size?: string | null;
          version?: string | null;
          author?: string | null;
          uploaded_by?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_course_progress: {
        Row: {
          id: string;
          profile_id: string;
          course_id: string;
          progress: number;
          started_at: string;
          completed_at: string | null;
          last_accessed: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          course_id: string;
          progress?: number;
          started_at?: string;
          completed_at?: string | null;
          last_accessed?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          course_id?: string;
          progress?: number;
          started_at?: string;
          completed_at?: string | null;
          last_accessed?: string;
        };
      };
      user_lesson_progress: {
        Row: {
          id: string;
          profile_id: string;
          lesson_id: string;
          completed: boolean;
          completed_at: string | null;
          time_spent: number;
          score: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          lesson_id: string;
          completed?: boolean;
          completed_at?: string | null;
          time_spent?: number;
          score?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          lesson_id?: string;
          completed?: boolean;
          completed_at?: string | null;
          time_spent?: number;
          score?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      resource_downloads: {
        Row: {
          id: string;
          resource_id: string;
          profile_id: string;
          downloaded_at: string;
          ip_address: string | null;
          user_agent: string | null;
        };
        Insert: {
          id?: string;
          resource_id: string;
          profile_id: string;
          downloaded_at?: string;
          ip_address?: string | null;
          user_agent?: string | null;
        };
        Update: {
          id?: string;
          resource_id?: string;
          profile_id?: string;
          downloaded_at?: string;
          ip_address?: string | null;
          user_agent?: string | null;
        };
      };
      tickets: {
        Row: {
          id: string;
          subject: string;
          description: string;
          status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
          priority: 'Low' | 'Medium' | 'High' | 'Urgent';
          category: 'Technical' | 'Account' | 'Course' | 'Resource' | 'Other';
          created_by: string;
          assigned_to: string | null;
          closed_at: string | null;
          resolution: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          subject: string;
          description: string;
          status?: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
          priority?: 'Low' | 'Medium' | 'High' | 'Urgent';
          category?: 'Technical' | 'Account' | 'Course' | 'Resource' | 'Other';
          created_by: string;
          assigned_to?: string | null;
          closed_at?: string | null;
          resolution?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          subject?: string;
          description?: string;
          status?: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
          priority?: 'Low' | 'Medium' | 'High' | 'Urgent';
          category?: 'Technical' | 'Account' | 'Course' | 'Resource' | 'Other';
          created_by?: string;
          assigned_to?: string | null;
          closed_at?: string | null;
          resolution?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      ticket_responses: {
        Row: {
          id: string;
          ticket_id: string;
          message: string;
          author: string;
          is_staff: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          ticket_id: string;
          message: string;
          author: string;
          is_staff?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          ticket_id?: string;
          message?: string;
          author?: string;
          is_staff?: boolean;
          created_at?: string;
        };
      };
      activity_log: {
        Row: {
          id: string;
          profile_id: string;
          action: string;
          target: string | null;
          details: Record<string, any> | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          action: string;
          target?: string | null;
          details?: Record<string, any> | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          action?: string;
          target?: string | null;
          details?: Record<string, any> | null;
          created_at?: string;
        };
      };
    };
    Views: {
      public_profiles: {
        Row: {
          id: string;
          name: string | null;
          role: 'Mentor' | 'Admin';
          team_number: string | null;
          school: string | null;
          region: string | null;
          bio: string;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
      };
    };
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
  };
};
