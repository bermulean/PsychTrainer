export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      case_attempts: {
        Row: {
          answer_concept_id: string | null
          answer_text: string | null
          attempt_number: number
          case_id: string
          clues_revealed: number
          created_at: string
          id: string
          is_correct: boolean | null
          reasoning_text: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer_concept_id?: string | null
          answer_text?: string | null
          attempt_number?: number
          case_id: string
          clues_revealed?: number
          created_at?: string
          id?: string
          is_correct?: boolean | null
          reasoning_text?: string | null
          user_id: string
        }
        Update: {
          answer_concept_id?: string | null
          answer_text?: string | null
          attempt_number?: number
          case_id?: string
          clues_revealed?: number
          created_at?: string
          id?: string
          is_correct?: boolean | null
          reasoning_text?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_attempts_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "clinical_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      case_classification_mappings: {
        Row: {
          case_id: string
          code: string | null
          educational_summary: string | null
          id: string
          mapping_type: string
          official_name: string | null
          source_reference: string | null
          system_name: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          case_id: string
          code?: string | null
          educational_summary?: string | null
          id?: string
          mapping_type?: string
          official_name?: string | null
          source_reference?: string | null
          system_name: string
          verified?: boolean
        }
        Update: {
          case_id?: string
          code?: string | null
          educational_summary?: string | null
          id?: string
          mapping_type?: string
          official_name?: string | null
          source_reference?: string | null
          system_name?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "case_classification_mappings_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "clinical_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      case_reviews: {
        Row: {
          case_id: string
          created_at: string
          decision: string
          id: string
          notes: string | null
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          decision: string
          id?: string
          notes?: string | null
          reviewer_id: string
        }
        Update: {
          case_id?: string
          created_at?: string
          decision?: string
          id?: string
          notes?: string | null
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_reviews_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "clinical_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      clinical_cases: {
        Row: {
          answer_key: NonNullable<Json>
          approved_at: string | null
          approved_by: string | null
          case_code: string
          case_content: NonNullable<Json>
          case_type: string
          category_id: string | null
          created_at: string
          created_by: string | null
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          fictional_notice: string
          id: string
          references_json: NonNullable<Json>
          reviewed_by: string | null
          status: Database["public"]["Enums"]["case_status"]
          title: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          answer_key?: NonNullable<Json>
          approved_at?: string | null
          approved_by?: string | null
          case_code: string
          case_content?: NonNullable<Json>
          case_type?: string
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          fictional_notice?: string
          id?: string
          references_json?: NonNullable<Json>
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["case_status"]
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          answer_key?: NonNullable<Json>
          approved_at?: string | null
          approved_by?: string | null
          case_code?: string
          case_content?: NonNullable<Json>
          case_type?: string
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          fictional_notice?: string
          id?: string
          references_json?: NonNullable<Json>
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["case_status"]
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "clinical_cases_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "diagnostic_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_case_schedule: {
        Row: {
          case_id: string
          practice_date: string
          slot: number
        }
        ComputedFields: never
        Insert: {
          case_id: string
          practice_date: string
          slot: number
        }
        Update: {
          case_id?: string
          practice_date?: string
          slot?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_case_schedule_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "clinical_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      diagnostic_categories: {
        Row: {
          active: boolean
          description: string | null
          id: string
          name_es: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          description?: string | null
          id?: string
          name_es: string
          slug: string
        }
        Update: {
          active?: boolean
          description?: string | null
          id?: string
          name_es?: string
          slug?: string
        }
        Relationships: []
      }
      learning_events: {
        Row: {
          category_id: string | null
          created_at: string
          event_type: string
          id: string
          metadata: NonNullable<Json>
          score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          score?: number | null
          user_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_events_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "diagnostic_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          preferred_level: Database["public"]["Enums"]["difficulty_level"]
          track: Database["public"]["Enums"]["user_track"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          preferred_level?: Database["public"]["Enums"]["difficulty_level"]
          track?: Database["public"]["Enums"]["user_track"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          preferred_level?: Database["public"]["Enums"]["difficulty_level"]
          track?: Database["public"]["Enums"]["user_track"]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "owner" | "learner"
      case_status: "draft" | "in_review" | "approved" | "rejected" | "archived"
      difficulty_level: "basic" | "intermediate" | "advanced"
      user_track: "student" | "professional"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["owner", "learner"],
      case_status: ["draft", "in_review", "approved", "rejected", "archived"],
      difficulty_level: ["basic", "intermediate", "advanced"],
      user_track: ["student", "professional"],
    },
  },
} as const
