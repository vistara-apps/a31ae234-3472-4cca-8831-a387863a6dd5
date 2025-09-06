import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key';

// Client for browser usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Admin client for server-side operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          user_id: string;
          auth_provider: string;
          created_at: string;
          subscription_status: 'free' | 'pro';
          selected_state: string;
          email?: string;
          name?: string;
          avatar_url?: string;
        };
        Insert: {
          user_id: string;
          auth_provider: string;
          subscription_status?: 'free' | 'pro';
          selected_state?: string;
          email?: string;
          name?: string;
          avatar_url?: string;
        };
        Update: {
          subscription_status?: 'free' | 'pro';
          selected_state?: string;
          email?: string;
          name?: string;
          avatar_url?: string;
        };
      };
      kyr_guides: {
        Row: {
          guide_id: string;
          title: string;
          content: string;
          category: string;
          created_at: string;
          state_specific?: string;
          is_premium?: boolean;
        };
        Insert: {
          guide_id?: string;
          title: string;
          content: string;
          category: string;
          state_specific?: string;
          is_premium?: boolean;
        };
        Update: {
          title?: string;
          content?: string;
          category?: string;
          state_specific?: string;
          is_premium?: boolean;
        };
      };
      state_law_summaries: {
        Row: {
          state: string;
          summary: string;
          last_updated: string;
          category?: string;
        };
        Insert: {
          state: string;
          summary: string;
          category?: string;
        };
        Update: {
          summary?: string;
          category?: string;
        };
      };
      interaction_logs: {
        Row: {
          log_id: string;
          user_id: string;
          timestamp: string;
          location: string;
          recording_url?: string;
          notes: string;
          metadata?: any;
        };
        Insert: {
          log_id?: string;
          user_id: string;
          location: string;
          recording_url?: string;
          notes: string;
          metadata?: any;
        };
        Update: {
          location?: string;
          recording_url?: string;
          notes?: string;
          metadata?: any;
        };
      };
      scripts: {
        Row: {
          script_id: string;
          language: string;
          scenario: string;
          text: string;
          created_at: string;
          is_premium?: boolean;
        };
        Insert: {
          script_id?: string;
          language: string;
          scenario: string;
          text: string;
          is_premium?: boolean;
        };
        Update: {
          language?: string;
          scenario?: string;
          text?: string;
          is_premium?: boolean;
        };
      };
      shareable_cards: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          content: string;
          state: string;
          category: string;
          created_at: string;
          image_url?: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          content: string;
          state: string;
          category: string;
          image_url?: string;
        };
        Update: {
          title?: string;
          content?: string;
          state?: string;
          category?: string;
          image_url?: string;
        };
      };
    };
  };
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type Inserts<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type Updates<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];
