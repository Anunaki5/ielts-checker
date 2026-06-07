export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  target_band: number
  essays_count: number
}

export interface Essay {
  id: string
  user_id: string
  title: string
  task_type: 'task1' | 'task2'
  prompt: string
  content: string
  word_count: number
  status: 'draft' | 'submitted' | 'analyzed'
  band_score?: number
  created_at: string
  updated_at: string
  feedback?: EssayFeedback
}

export interface EssayFeedback {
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
  grammar_errors: GrammarError[]
  vocabulary_analysis: VocabularyAnalysis
  readability_data: ReadabilityData
  created_at: string
}

export interface GrammarError {
  message: string
  offset: number
  length: number
  rule: string
  replacements: string[]
  context: string
  severity: 'error' | 'warning' | 'suggestion'
}

export interface VocabularyAnalysis {
  total_words: number
  unique_words: number
  diversity_score: number
  academic_words: string[]
  academic_percentage: number
  repeated_words: { word: string; count: number }[]
  advanced_suggestions: { word: string; alternatives: string[] }[]
}

export interface ReadabilityData {
  reading_level: string
  flesch_score: number
  avg_sentence_length: number
  avg_word_length: number
  sentence_count: number
  paragraph_count: number
  clarity_score: number
  complexity_level: 'Simple' | 'Moderate' | 'Complex' | 'Academic'
}

export interface BandCriteria {
  task_achievement: number
  coherence_cohesion: number
  lexical_resource: number
  grammatical_range: number
  overall: number
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  author: string
  cover_image?: string
  published: boolean
  views: number
  created_at: string
  read_time?: number
}

export type TaskType = 'task1' | 'task2'
export type BandScore = 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5 | 5.5 | 6 | 6.5 | 7 | 7.5 | 8 | 8.5 | 9
