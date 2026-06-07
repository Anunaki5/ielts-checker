import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
})

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          target_band: number
          essays_count: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      essays: {
        Row: {
          id: string
          user_id: string
          title: string
          task_type: 'task1' | 'task2'
          prompt: string
          content: string
          word_count: number
          status: 'draft' | 'submitted' | 'analyzed'
          band_score: number | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['essays']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['essays']['Insert']>
      }
      essay_feedback: {
        Row: {
          id: string
          essay_id: string
          task_achievement: number
          coherence_cohesion: number
          lexical_resource: number
          grammatical_range: number
          overall_band: number
          ta_feedback: string
          cc_feedback: string
          lr_feedback: string
          gr_feedback: string
          grammar_errors: string
          vocabulary_analysis: string
          readability_data: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['essay_feedback']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['essay_feedback']['Insert']>
      }
      blog_posts: {
        Row: {
          id: string
          slug: string
          title: string
          excerpt: string
          content: string
          category: string
          tags: string[]
          author: string
          cover_image: string | null
          published: boolean
          views: number
          created_at: string
          updated_at: string
        }
      }
    }
  }
}
