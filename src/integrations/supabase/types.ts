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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accountability_connections: {
        Row: {
          commitment_by_partner: string | null
          commitment_by_user: string | null
          created_at: string
          ended_at: string | null
          id: string
          invite_id: string | null
          muted_by_partner: boolean
          muted_by_user: boolean
          partner_id: string
          share_by_partner: boolean
          share_by_user: boolean
          share_status: boolean
          share_streak: boolean
          status: Database["public"]["Enums"]["accountability_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          commitment_by_partner?: string | null
          commitment_by_user?: string | null
          created_at?: string
          ended_at?: string | null
          id?: string
          invite_id?: string | null
          muted_by_partner?: boolean
          muted_by_user?: boolean
          partner_id: string
          share_by_partner?: boolean
          share_by_user?: boolean
          share_status?: boolean
          share_streak?: boolean
          status?: Database["public"]["Enums"]["accountability_status"]
          user_id: string
        }
        Update: {
          commitment_by_partner?: string | null
          commitment_by_user?: string | null
          created_at?: string
          ended_at?: string | null
          id?: string
          invite_id?: string | null
          muted_by_partner?: boolean
          muted_by_user?: boolean
          partner_id?: string
          share_by_partner?: boolean
          share_by_user?: boolean
          share_status?: boolean
          share_streak?: boolean
          status?: Database["public"]["Enums"]["accountability_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "accountability_connections_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: false
            referencedRelation: "accountability_invites"
            referencedColumns: ["id"]
          },
        ]
      }
      accountability_events: {
        Row: {
          actor_id: string
          category: string | null
          connection_id: string
          contract_id: string | null
          created_at: string
          id: string
          kind: string
          message: string | null
          recipient_id: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          category?: string | null
          connection_id: string
          contract_id?: string | null
          created_at?: string
          id?: string
          kind: string
          message?: string | null
          recipient_id: string
          template_id?: string | null
        }
        Update: {
          actor_id?: string
          category?: string | null
          connection_id?: string
          contract_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          message?: string | null
          recipient_id?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "accountability_events_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "accountability_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accountability_events_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      accountability_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          expires_at: string
          id: string
          inviter_id: string
          revoked_at: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          expires_at: string
          id?: string
          inviter_id: string
          revoked_at?: string | null
          token_hash: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          inviter_id?: string
          revoked_at?: string | null
          token_hash?: string
        }
        Relationships: []
      }
      accountability_pacts: {
        Row: {
          created_at: string
          daily_target: number
          id: string
          owner_id: string
          partner_id: string
          stake_coins: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_target?: number
          id?: string
          owner_id: string
          partner_id: string
          stake_coins?: number
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          daily_target?: number
          id?: string
          owner_id?: string
          partner_id?: string
          stake_coins?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      acct_checkins: {
        Row: {
          action: string | null
          completed: boolean
          created_at: string
          day: string
          id: string
          needs_help: boolean
          next_step: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          completed?: boolean
          created_at?: string
          day: string
          id?: string
          needs_help?: boolean
          next_step?: string | null
          user_id?: string
        }
        Update: {
          action?: string | null
          completed?: boolean
          created_at?: string
          day?: string
          id?: string
          needs_help?: boolean
          next_step?: string | null
          user_id?: string
        }
        Relationships: []
      }
      acct_cheers: {
        Row: {
          connection_id: string
          created_at: string
          day: string
          id: string
          kind: string
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          created_at?: string
          day?: string
          id?: string
          kind: string
          recipient_id: string
          sender_id: string
        }
        Update: {
          connection_id?: string
          created_at?: string
          day?: string
          id?: string
          kind?: string
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acct_cheers_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "accountability_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      acct_milestones_seen: {
        Row: {
          kind: string
          milestone: number
          seen_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          kind: string
          milestone: number
          seen_at?: string
          user_id?: string
        }
        Update: {
          kind?: string
          milestone?: number
          seen_at?: string
          user_id?: string
        }
        Relationships: []
      }
      acct_settings: {
        Row: {
          show_tree: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          show_tree?: boolean
          updated_at?: string
          user_id?: string
        }
        Update: {
          show_tree?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      alarm_events: {
        Row: {
          alarm_id: string
          coins_awarded: number
          correct_in_row: number
          created_at: string
          difficulty: number
          first_ring_at: string | null
          id: string
          is_test: boolean
          last_answer_at: string | null
          local_date: string
          mission_issued_at: string | null
          mission_last_reject_at: string | null
          mission_rejections: number
          next_push_at: string | null
          push_round: number
          question_answer: string | null
          question_cycle: number
          question_explanation: string | null
          question_hash: string | null
          question_id: string | null
          question_options: Json | null
          question_text: string | null
          question_type: string
          question_version: number
          reward_result: string | null
          saved_at: string
          scheduled_for: string
          solved_at: string | null
          status: string
          tier: number
          timezone: string
          user_id: string
          wake_time: string
        }
        ComputedFields: never
        Insert: {
          alarm_id: string
          coins_awarded?: number
          correct_in_row?: number
          created_at?: string
          difficulty?: number
          first_ring_at?: string | null
          id?: string
          is_test?: boolean
          last_answer_at?: string | null
          local_date: string
          mission_issued_at?: string | null
          mission_last_reject_at?: string | null
          mission_rejections?: number
          next_push_at?: string | null
          push_round?: number
          question_answer?: string | null
          question_cycle?: number
          question_explanation?: string | null
          question_hash?: string | null
          question_id?: string | null
          question_options?: Json | null
          question_text?: string | null
          question_type: string
          question_version?: number
          reward_result?: string | null
          saved_at: string
          scheduled_for: string
          solved_at?: string | null
          status?: string
          tier?: number
          timezone: string
          user_id: string
          wake_time: string
        }
        Update: {
          alarm_id?: string
          coins_awarded?: number
          correct_in_row?: number
          created_at?: string
          difficulty?: number
          first_ring_at?: string | null
          id?: string
          is_test?: boolean
          last_answer_at?: string | null
          local_date?: string
          mission_issued_at?: string | null
          mission_last_reject_at?: string | null
          mission_rejections?: number
          next_push_at?: string | null
          push_round?: number
          question_answer?: string | null
          question_cycle?: number
          question_explanation?: string | null
          question_hash?: string | null
          question_id?: string | null
          question_options?: Json | null
          question_text?: string | null
          question_type?: string
          question_version?: number
          reward_result?: string | null
          saved_at?: string
          scheduled_for?: string
          solved_at?: string | null
          status?: string
          tier?: number
          timezone?: string
          user_id?: string
          wake_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "alarm_events_alarm_id_fkey"
            columns: ["alarm_id"]
            isOneToOne: false
            referencedRelation: "alarms"
            referencedColumns: ["id"]
          },
        ]
      }
      alarm_sessions: {
        Row: {
          alarm_id: string
          attempts: number
          checked_in_at: string | null
          coins_awarded: number
          completed_on: string
          created_at: string
          id: string
          recovered: boolean
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alarm_id: string
          attempts?: number
          checked_in_at?: string | null
          coins_awarded?: number
          completed_on?: string
          created_at?: string
          id?: string
          recovered?: boolean
          status?: string
          user_id: string
        }
        Update: {
          alarm_id?: string
          attempts?: number
          checked_in_at?: string | null
          coins_awarded?: number
          completed_on?: string
          created_at?: string
          id?: string
          recovered?: boolean
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "alarm_sessions_alarm_id_fkey"
            columns: ["alarm_id"]
            isOneToOne: false
            referencedRelation: "alarms"
            referencedColumns: ["id"]
          },
        ]
      }
      alarms: {
        Row: {
          challenge_started_on: string | null
          challenge_type: string
          checkin_window_minutes: number
          created_at: string
          days: number[]
          id: string
          is_active: boolean
          label: string | null
          recovery_enabled: boolean
          sleep_recommendation: string | null
          time: string
          tone: string
          updated_at: string
          user_id: string
          wake_difficulty: number
          wake_mission_lang: string
          wake_mission_rounds: number
          wake_next_fire_at: string | null
          wake_repeat_daily: boolean
          wake_saved_at: string | null
          wake_timezone: string | null
        }
        ComputedFields: never
        Insert: {
          challenge_started_on?: string | null
          challenge_type?: string
          checkin_window_minutes?: number
          created_at?: string
          days?: number[]
          id?: string
          is_active?: boolean
          label?: string | null
          recovery_enabled?: boolean
          sleep_recommendation?: string | null
          time: string
          tone?: string
          updated_at?: string
          user_id: string
          wake_difficulty?: number
          wake_mission_lang?: string
          wake_mission_rounds?: number
          wake_next_fire_at?: string | null
          wake_repeat_daily?: boolean
          wake_saved_at?: string | null
          wake_timezone?: string | null
        }
        Update: {
          challenge_started_on?: string | null
          challenge_type?: string
          checkin_window_minutes?: number
          created_at?: string
          days?: number[]
          id?: string
          is_active?: boolean
          label?: string | null
          recovery_enabled?: boolean
          sleep_recommendation?: string | null
          time?: string
          tone?: string
          updated_at?: string
          user_id?: string
          wake_difficulty?: number
          wake_mission_lang?: string
          wake_mission_rounds?: number
          wake_next_fire_at?: string | null
          wake_repeat_daily?: boolean
          wake_saved_at?: string | null
          wake_timezone?: string | null
        }
        Relationships: []
      }
      app_trials: {
        Row: {
          created_at: string
          trial_ends_at: string
          trial_started_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          trial_ends_at?: string
          trial_started_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          trial_ends_at?: string
          trial_started_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      billing_notifications: {
        Row: {
          event_id: string
          event_type: string | null
          id: string
          processed_at: string
          provider: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type?: string | null
          id?: string
          processed_at?: string
          provider?: string
          user_id?: string | null
        }
        Update: {
          event_id?: string
          event_type?: string | null
          id?: string
          processed_at?: string
          provider?: string
          user_id?: string | null
        }
        Relationships: []
      }
      billing_plans: {
        Row: {
          amount: number
          created_at: string
          currency: string
          environment: string
          id: string
          period: string
          plan_id: string
          price_key: string
          provider: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency: string
          environment: string
          id?: string
          period: string
          plan_id: string
          price_key: string
          provider?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          environment?: string
          id?: string
          period?: string
          plan_id?: string
          price_key?: string
          provider?: string
          updated_at?: string
        }
        Relationships: []
      }
      coach_conversations: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_memory: {
        Row: {
          created_at: string
          id: string
          note: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
          suggested_action: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
          suggested_action?: Json | null
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
          suggested_action?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "coach_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_notes: {
        Row: {
          consistency_score: number
          created_at: string
          id: string
          note_date: string
          recommended_focus: string | null
          summary_text: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consistency_score?: number
          created_at?: string
          id?: string
          note_date?: string
          recommended_focus?: string | null
          summary_text: string
          updated_at?: string
          user_id: string
        }
        Update: {
          consistency_score?: number
          created_at?: string
          id?: string
          note_date?: string
          recommended_focus?: string | null
          summary_text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_plan_materialized: {
        Row: {
          created_at: string
          day_index: number
          id: string
          local_day: string
          plan_id: string
          task_id: string | null
          task_index: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_index: number
          id?: string
          local_day: string
          plan_id: string
          task_id?: string | null
          task_index: number
          user_id: string
        }
        Update: {
          created_at?: string
          day_index?: number
          id?: string
          local_day?: string
          plan_id?: string
          task_id?: string | null
          task_index?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_plan_materialized_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "coach_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_plans: {
        Row: {
          confirmed_at: string | null
          created_at: string
          days: number
          goal: string | null
          id: string
          plan: NonNullable<Json>
          start_date: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          days: number
          goal?: string | null
          id?: string
          plan?: NonNullable<Json>
          start_date?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          days?: number
          goal?: string | null
          id?: string
          plan?: NonNullable<Json>
          start_date?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_profile: {
        Row: {
          age_range: string | null
          coach_style: string | null
          onboarding_done: boolean
          slots: NonNullable<Json>
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          coach_style?: string | null
          onboarding_done?: boolean
          slots?: NonNullable<Json>
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          age_range?: string | null
          coach_style?: string | null
          onboarding_done?: boolean
          slots?: NonNullable<Json>
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_sessions: {
        Row: {
          created_at: string
          ended_at: string | null
          id: string
          model: string | null
          next_check_in_at: string | null
          provider: string
          quality: NonNullable<Json>
          session_id: string | null
          short_session_summary: string | null
          started_at: string
          user_agreed_next_action: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          id?: string
          model?: string | null
          next_check_in_at?: string | null
          provider?: string
          quality?: NonNullable<Json>
          session_id?: string | null
          short_session_summary?: string | null
          started_at?: string
          user_agreed_next_action?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          id?: string
          model?: string | null
          next_check_in_at?: string | null
          provider?: string
          quality?: NonNullable<Json>
          session_id?: string | null
          short_session_summary?: string | null
          started_at?: string
          user_agreed_next_action?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cofocus_sessions: {
        Row: {
          connection_id: string
          created_at: string
          ends_at: string | null
          guest_checkin: string | null
          guest_id: string
          guest_seen_at: string | null
          host_checkin: string | null
          host_id: string
          host_seen_at: string | null
          id: string
          minutes: number
          quiet_mode: boolean
          starts_at: string | null
          status: string
          task_title: string
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          created_at?: string
          ends_at?: string | null
          guest_checkin?: string | null
          guest_id: string
          guest_seen_at?: string | null
          host_checkin?: string | null
          host_id: string
          host_seen_at?: string | null
          id?: string
          minutes: number
          quiet_mode?: boolean
          starts_at?: string | null
          status?: string
          task_title: string
        }
        Update: {
          connection_id?: string
          created_at?: string
          ends_at?: string | null
          guest_checkin?: string | null
          guest_id?: string
          guest_seen_at?: string | null
          host_checkin?: string | null
          host_id?: string
          host_seen_at?: string | null
          id?: string
          minutes?: number
          quiet_mode?: boolean
          starts_at?: string | null
          status?: string
          task_title?: string
        }
        Relationships: [
          {
            foreignKeyName: "cofocus_sessions_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "accountability_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      coin_transactions: {
        Row: {
          amount: number
          created_at: string
          id: string
          reason: string
          ref_id: string | null
          reward_key: string | null
          reward_local_date: string | null
          reward_source: string | null
          reward_timezone: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          reason: string
          ref_id?: string | null
          reward_key?: string | null
          reward_local_date?: string | null
          reward_source?: string | null
          reward_timezone?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          reason?: string
          ref_id?: string | null
          reward_key?: string | null
          reward_local_date?: string | null
          reward_source?: string | null
          reward_timezone?: string | null
          user_id?: string
        }
        Relationships: []
      }
      commitment_reminders: {
        Row: {
          contract_id: string
          created_at: string
          fire_at: string
          id: string
          idempotency_key: string
          kind: string
          sent_at: string | null
          status: string
          timezone: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          fire_at: string
          id?: string
          idempotency_key: string
          kind?: string
          sent_at?: string | null
          status?: string
          timezone: string
          user_id: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          fire_at?: string
          id?: string
          idempotency_key?: string
          kind?: string
          sent_at?: string | null
          status?: string
          timezone?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commitment_reminders_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_events: {
        Row: {
          contract_id: string
          created_at: string
          from_status: Database["public"]["Enums"]["contract_status"] | null
          id: number
          kind: string
          meta: NonNullable<Json>
          to_status: Database["public"]["Enums"]["contract_status"] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          from_status?: Database["public"]["Enums"]["contract_status"] | null
          id?: never
          kind: string
          meta?: NonNullable<Json>
          to_status?: Database["public"]["Enums"]["contract_status"] | null
          user_id: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          from_status?: Database["public"]["Enums"]["contract_status"] | null
          id?: never
          kind?: string
          meta?: NonNullable<Json>
          to_status?: Database["public"]["Enums"]["contract_status"] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_events_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_sessions: {
        Row: {
          client_instance_id: string | null
          contract_id: string
          created_at: string
          elapsed_seconds: number | null
          ended_at: string | null
          exit_reason: string | null
          expected_end_at: string
          id: string
          session_status: Database["public"]["Enums"]["contract_session_status"]
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_instance_id?: string | null
          contract_id: string
          created_at?: string
          elapsed_seconds?: number | null
          ended_at?: string | null
          exit_reason?: string | null
          expected_end_at: string
          id?: string
          session_status?: Database["public"]["Enums"]["contract_session_status"]
          started_at?: string
          user_id: string
        }
        Update: {
          client_instance_id?: string | null
          contract_id?: string
          created_at?: string
          elapsed_seconds?: number | null
          ended_at?: string | null
          exit_reason?: string | null
          expected_end_at?: string
          id?: string
          session_status?: Database["public"]["Enums"]["contract_session_status"]
          started_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_sessions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_coin_decay: {
        Row: {
          created_at: string
          earned: number
          local_day: string
          penalized: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          earned: number
          local_day: string
          penalized: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          earned?: number
          local_day?: string
          penalized?: boolean
          user_id?: string
        }
        Relationships: []
      }
      daily_contracts: {
        Row: {
          accountability_enabled: boolean
          category: string
          coins_awarded: number
          comeback_ends_at: string | null
          comeback_started_at: string | null
          completed_at: string | null
          created_at: string
          deadline_at: string | null
          difficulty: number
          done_criteria: string | null
          evidence_required: string
          expires_at: string | null
          fallback_action: string | null
          goal_id: string | null
          id: string
          is_recovery: boolean
          is_solo: boolean
          local_day: string
          minimum_version: string | null
          obstacles: string | null
          partner_visibility: string
          paused_at: string | null
          planned_seconds: number
          private_note: string | null
          proof_method: string
          recovery_of_id: string | null
          reminder_pref: string
          rescue_seconds: number
          rewarded_at: string | null
          scheduled_at: string
          started_at: string | null
          status: Database["public"]["Enums"]["contract_status"]
          timezone: string
          title: string
          trigger_text: string | null
          updated_at: string
          user_id: string
          version: number
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          accountability_enabled?: boolean
          category: string
          coins_awarded?: number
          comeback_ends_at?: string | null
          comeback_started_at?: string | null
          completed_at?: string | null
          created_at?: string
          deadline_at?: string | null
          difficulty?: number
          done_criteria?: string | null
          evidence_required?: string
          expires_at?: string | null
          fallback_action?: string | null
          goal_id?: string | null
          id?: string
          is_recovery?: boolean
          is_solo?: boolean
          local_day: string
          minimum_version?: string | null
          obstacles?: string | null
          partner_visibility?: string
          paused_at?: string | null
          planned_seconds: number
          private_note?: string | null
          proof_method: string
          recovery_of_id?: string | null
          reminder_pref?: string
          rescue_seconds: number
          rewarded_at?: string | null
          scheduled_at: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          timezone: string
          title: string
          trigger_text?: string | null
          updated_at?: string
          user_id: string
          version?: number
          xp_awarded?: number
        }
        Update: {
          accountability_enabled?: boolean
          category?: string
          coins_awarded?: number
          comeback_ends_at?: string | null
          comeback_started_at?: string | null
          completed_at?: string | null
          created_at?: string
          deadline_at?: string | null
          difficulty?: number
          done_criteria?: string | null
          evidence_required?: string
          expires_at?: string | null
          fallback_action?: string | null
          goal_id?: string | null
          id?: string
          is_recovery?: boolean
          is_solo?: boolean
          local_day?: string
          minimum_version?: string | null
          obstacles?: string | null
          partner_visibility?: string
          paused_at?: string | null
          planned_seconds?: number
          private_note?: string | null
          proof_method?: string
          recovery_of_id?: string | null
          reminder_pref?: string
          rescue_seconds?: number
          rewarded_at?: string | null
          scheduled_at?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          timezone?: string
          title?: string
          trigger_text?: string | null
          updated_at?: string
          user_id?: string
          version?: number
          xp_awarded?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_contracts_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_contracts_recovery_of_id_fkey"
            columns: ["recovery_of_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_top_tasks: {
        Row: {
          coins_awarded: number
          created_at: string
          day: string
          done: boolean
          id: string
          slot: number
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coins_awarded?: number
          created_at?: string
          day: string
          done?: boolean
          id?: string
          slot: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          coins_awarded?: number
          created_at?: string
          day?: string
          done?: boolean
          id?: string
          slot?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      entitlements: {
        Row: {
          product_id: string | null
          purchase_token_hash: string | null
          subscription_expires_at: string | null
          subscription_status: string
          trial_claimed: boolean
          trial_ends_at: string | null
          trial_started_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          product_id?: string | null
          purchase_token_hash?: string | null
          subscription_expires_at?: string | null
          subscription_status?: string
          trial_claimed?: boolean
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          product_id?: string | null
          purchase_token_hash?: string | null
          subscription_expires_at?: string | null
          subscription_status?: string
          trial_claimed?: boolean
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      first_launch_assessments: {
        Row: {
          answers: NonNullable<Json>
          baseline_score: number
          completed_at: string
          created_at: string
          estimated_daily_lost_hours: number
          potential_daily_reclaim_hours: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          baseline_score: number
          completed_at?: string
          created_at?: string
          estimated_daily_lost_hours: number
          potential_daily_reclaim_hours: number
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          baseline_score?: number
          completed_at?: string
          created_at?: string
          estimated_daily_lost_hours?: number
          potential_daily_reclaim_hours?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      focus_sessions: {
        Row: {
          blocked_apps: string[]
          coins_awarded: number
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          intensity: string | null
          lock_mode: string
          minutes: number
          reward_active_seconds: number
          reward_lifecycle: string | null
          reward_ping_at: string | null
          session_token: string | null
          started_at: string | null
          tier: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_apps?: string[]
          coins_awarded?: number
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          intensity?: string | null
          lock_mode?: string
          minutes: number
          reward_active_seconds?: number
          reward_lifecycle?: string | null
          reward_ping_at?: string | null
          session_token?: string | null
          started_at?: string | null
          tier: string
          user_id: string
        }
        Update: {
          blocked_apps?: string[]
          coins_awarded?: number
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          intensity?: string | null
          lock_mode?: string
          minutes?: number
          reward_active_seconds?: number
          reward_lifecycle?: string | null
          reward_ping_at?: string | null
          session_token?: string | null
          started_at?: string | null
          tier?: string
          user_id?: string
        }
        Relationships: []
      }
      friendships: {
        Row: {
          addressee_id: string
          created_at: string
          id: string
          requester_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addressee_id: string
          created_at?: string
          id?: string
          requester_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          addressee_id?: string
          created_at?: string
          id?: string
          requester_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      goal_habits: {
        Row: {
          created_at: string
          goal_id: string
          id: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          goal_id: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          goal_id?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_habits_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goal_habits_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      goals: {
        Row: {
          category: string | null
          celebrated: boolean
          completed: boolean
          completed_at: string | null
          created_at: string
          description: string | null
          earned_coins: number
          id: string
          plan_duration: string
          progress: number
          started_on: string
          target_coins: number
          target_date: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          celebrated?: boolean
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          description?: string | null
          earned_coins?: number
          id?: string
          plan_duration?: string
          progress?: number
          started_on?: string
          target_coins?: number
          target_date?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          celebrated?: boolean
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          description?: string | null
          earned_coins?: number
          id?: string
          plan_duration?: string
          progress?: number
          started_on?: string
          target_coins?: number
          target_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goals_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      habit_reminders: {
        Row: {
          created_at: string
          enabled: boolean
          goal_id: string | null
          id: string
          last_scheduled_at: string | null
          notification_id: number | null
          remind_at: string
          repeat_mode: string
          scheduling_error: string | null
          scheduling_status: string
          snooze_minutes: number
          sound: string
          task_id: string | null
          timezone: string
          title: string | null
          updated_at: string
          user_id: string
          vibration: boolean
          weekdays: number[]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          goal_id?: string | null
          id?: string
          last_scheduled_at?: string | null
          notification_id?: number | null
          remind_at?: string
          repeat_mode?: string
          scheduling_error?: string | null
          scheduling_status?: string
          snooze_minutes?: number
          sound?: string
          task_id?: string | null
          timezone?: string
          title?: string | null
          updated_at?: string
          user_id: string
          vibration?: boolean
          weekdays?: number[]
        }
        Update: {
          created_at?: string
          enabled?: boolean
          goal_id?: string | null
          id?: string
          last_scheduled_at?: string | null
          notification_id?: number | null
          remind_at?: string
          repeat_mode?: string
          scheduling_error?: string | null
          scheduling_status?: string
          snooze_minutes?: number
          sound?: string
          task_id?: string | null
          timezone?: string
          title?: string | null
          updated_at?: string
          user_id?: string
          vibration?: boolean
          weekdays?: number[]
        }
        Relationships: [
          {
            foreignKeyName: "habit_reminders_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "habit_reminders_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      nudge_suggestion_log: {
        Row: {
          created_at: string
          id: number
          local_day: string
          receiver: string
          sender: string
          template_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          local_day: string
          receiver: string
          sender: string
          template_id: string
        }
        Update: {
          created_at?: string
          id?: never
          local_day?: string
          receiver?: string
          sender?: string
          template_id?: string
        }
        Relationships: []
      }
      nudge_templates: {
        Row: {
          active: boolean
          category: string
          created_at: string
          id: string
          language: string
          state_tag: string
          text: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          id: string
          language?: string
          state_tag?: string
          text: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          id?: string
          language?: string
          state_tag?: string
          text?: string
        }
        Relationships: []
      }
      pact_disputes: {
        Row: {
          closes_at: string
          id: string
          opened_at: string
          opened_by: string
          pact_id: string
          proof_id: string
          reason: string
          resolution: string | null
          resolved_at: string | null
        }
        ComputedFields: never
        Insert: {
          closes_at: string
          id?: string
          opened_at?: string
          opened_by: string
          pact_id: string
          proof_id: string
          reason: string
          resolution?: string | null
          resolved_at?: string | null
        }
        Update: {
          closes_at?: string
          id?: string
          opened_at?: string
          opened_by?: string
          pact_id?: string
          proof_id?: string
          reason?: string
          resolution?: string | null
          resolved_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pact_disputes_pact_id_fkey"
            columns: ["pact_id"]
            isOneToOne: false
            referencedRelation: "pact_stakes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pact_disputes_proof_id_fkey"
            columns: ["proof_id"]
            isOneToOne: false
            referencedRelation: "proof_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      pact_nudges: {
        Row: {
          created_at: string
          from_user: string
          id: string
          message: string
          pact_id: string
          to_user: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_user: string
          id?: string
          message: string
          pact_id: string
          to_user: string
        }
        Update: {
          created_at?: string
          from_user?: string
          id?: string
          message?: string
          pact_id?: string
          to_user?: string
        }
        Relationships: [
          {
            foreignKeyName: "pact_nudges_pact_id_fkey"
            columns: ["pact_id"]
            isOneToOne: false
            referencedRelation: "accountability_pacts"
            referencedColumns: ["id"]
          },
        ]
      }
      pact_stakes: {
        Row: {
          cancel_requested_by: string | null
          connection_id: string
          created_at: string
          creator_accepted_at: string | null
          creator_contract_id: string
          creator_id: string
          id: string
          outcome: string | null
          partner_accepted_at: string | null
          partner_contract_id: string | null
          partner_id: string
          settled_at: string | null
          stake_coins: number
          state: string
          terms_version: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_requested_by?: string | null
          connection_id: string
          created_at?: string
          creator_accepted_at?: string | null
          creator_contract_id: string
          creator_id: string
          id?: string
          outcome?: string | null
          partner_accepted_at?: string | null
          partner_contract_id?: string | null
          partner_id: string
          settled_at?: string | null
          stake_coins: number
          state?: string
          terms_version?: number
          updated_at?: string
        }
        Update: {
          cancel_requested_by?: string | null
          connection_id?: string
          created_at?: string
          creator_accepted_at?: string | null
          creator_contract_id?: string
          creator_id?: string
          id?: string
          outcome?: string | null
          partner_accepted_at?: string | null
          partner_contract_id?: string | null
          partner_id?: string
          settled_at?: string | null
          stake_coins?: number
          state?: string
          terms_version?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pact_stakes_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "accountability_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pact_stakes_creator_contract_id_fkey"
            columns: ["creator_contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pact_stakes_partner_contract_id_fkey"
            columns: ["partner_contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_events: {
        Row: {
          category: string | null
          connection_id: string
          created_at: string
          from_user: string
          id: string
          kind: string
          seen_at: string | null
          template_id: string | null
          text: string
          to_user: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          connection_id: string
          created_at?: string
          from_user: string
          id?: string
          kind: string
          seen_at?: string | null
          template_id?: string | null
          text: string
          to_user: string
        }
        Update: {
          category?: string | null
          connection_id?: string
          created_at?: string
          from_user?: string
          id?: string
          kind?: string
          seen_at?: string | null
          template_id?: string | null
          text?: string
          to_user?: string
        }
        Relationships: []
      }
      partner_messages: {
        Row: {
          body: string
          connection_id: string
          created_at: string
          id: string
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          connection_id: string
          created_at?: string
          id?: string
          recipient_id: string
          sender_id: string
        }
        Update: {
          body?: string
          connection_id?: string
          created_at?: string
          id?: string
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_messages_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "accountability_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_events: {
        Row: {
          amount: number | null
          created_at: string
          currency: string | null
          environment: string
          event_type: string
          id: string
          provider_event_id: string
          raw: Json | null
          status: string | null
          subscription_id: string | null
          transaction_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          environment: string
          event_type: string
          id?: string
          provider_event_id: string
          raw?: Json | null
          status?: string | null
          subscription_id?: string | null
          transaction_id?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          environment?: string
          event_type?: string
          id?: string
          provider_event_id?: string
          raw?: Json | null
          status?: string | null
          subscription_id?: string | null
          transaction_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      plan_tasks: {
        Row: {
          completed: boolean
          created_at: string
          day_number: number | null
          description: string | null
          duration_minutes: number | null
          id: string
          plan_title: string | null
          task_date: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          day_number?: number | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          plan_title?: string | null
          task_date: string
          title: string
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          day_number?: number | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          plan_title?: string | null
          task_date?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          acquisition_source: string | null
          active_subscription_id: string | null
          age_range: string | null
          avatar_url: string | null
          behavioral_tracking_allowed: boolean
          biggest_distraction: string | null
          bio: string | null
          coins: number
          commitment_milestone: number | null
          consistency_days: number | null
          country: string
          created_at: string
          display_name: string | null
          first_habit: string | null
          gym_lat: number | null
          gym_lng: number | null
          gym_radius_m: number
          id: string
          is_subscribed: boolean
          last_activity_date: string | null
          last_penalty_date: string | null
          longest_streak: number
          onboarded: boolean
          onboarding_answered_at: string | null
          onboarding_blocker: string | null
          onboarding_completed: boolean
          onboarding_completed_at: string | null
          onboarding_goal: string | null
          onboarding_habit_count: number | null
          onboarding_step: number
          onboarding_version: number
          preferred_focus_time: string | null
          preferred_name: string | null
          primary_goal: string | null
          referral_code: string | null
          referred_by: string | null
          reward_timezone: string
          routine_breaker: string | null
          safe_minor_mode: boolean
          shields: number
          sleep_time: string | null
          social_hours_daily: number | null
          streak: number
          subscription_platform: string | null
          trial_ends_at: string | null
          trial_started_at: string | null
          updated_at: string
          username: string | null
          wake_time: string | null
        }
        ComputedFields: never
        Insert: {
          acquisition_source?: string | null
          active_subscription_id?: string | null
          age_range?: string | null
          avatar_url?: string | null
          behavioral_tracking_allowed?: boolean
          biggest_distraction?: string | null
          bio?: string | null
          coins?: number
          commitment_milestone?: number | null
          consistency_days?: number | null
          country?: string
          created_at?: string
          display_name?: string | null
          first_habit?: string | null
          gym_lat?: number | null
          gym_lng?: number | null
          gym_radius_m?: number
          id: string
          is_subscribed?: boolean
          last_activity_date?: string | null
          last_penalty_date?: string | null
          longest_streak?: number
          onboarded?: boolean
          onboarding_answered_at?: string | null
          onboarding_blocker?: string | null
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          onboarding_goal?: string | null
          onboarding_habit_count?: number | null
          onboarding_step?: number
          onboarding_version?: number
          preferred_focus_time?: string | null
          preferred_name?: string | null
          primary_goal?: string | null
          referral_code?: string | null
          referred_by?: string | null
          reward_timezone?: string
          routine_breaker?: string | null
          safe_minor_mode?: boolean
          shields?: number
          sleep_time?: string | null
          social_hours_daily?: number | null
          streak?: number
          subscription_platform?: string | null
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          username?: string | null
          wake_time?: string | null
        }
        Update: {
          acquisition_source?: string | null
          active_subscription_id?: string | null
          age_range?: string | null
          avatar_url?: string | null
          behavioral_tracking_allowed?: boolean
          biggest_distraction?: string | null
          bio?: string | null
          coins?: number
          commitment_milestone?: number | null
          consistency_days?: number | null
          country?: string
          created_at?: string
          display_name?: string | null
          first_habit?: string | null
          gym_lat?: number | null
          gym_lng?: number | null
          gym_radius_m?: number
          id?: string
          is_subscribed?: boolean
          last_activity_date?: string | null
          last_penalty_date?: string | null
          longest_streak?: number
          onboarded?: boolean
          onboarding_answered_at?: string | null
          onboarding_blocker?: string | null
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          onboarding_goal?: string | null
          onboarding_habit_count?: number | null
          onboarding_step?: number
          onboarding_version?: number
          preferred_focus_time?: string | null
          preferred_name?: string | null
          primary_goal?: string | null
          referral_code?: string | null
          referred_by?: string | null
          reward_timezone?: string
          routine_breaker?: string | null
          safe_minor_mode?: boolean
          shields?: number
          sleep_time?: string | null
          social_hours_daily?: number | null
          streak?: number
          subscription_platform?: string | null
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          username?: string | null
          wake_time?: string | null
        }
        Relationships: []
      }
      proof_submissions: {
        Row: {
          asked_once: boolean
          confidence: number | null
          contract_id: string
          created_at: string
          id: string
          partner_review_status: string | null
          private_storage_path: string | null
          proof_type: string
          reason_code: string | null
          retry_count: number
          review_note: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          session_id: string | null
          status: Database["public"]["Enums"]["proof_status"]
          text_evidence: string | null
          user_id: string
          verified_at: string | null
          verifier_version: string | null
        }
        ComputedFields: never
        Insert: {
          asked_once?: boolean
          confidence?: number | null
          contract_id: string
          created_at?: string
          id?: string
          partner_review_status?: string | null
          private_storage_path?: string | null
          proof_type: string
          reason_code?: string | null
          retry_count?: number
          review_note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["proof_status"]
          text_evidence?: string | null
          user_id: string
          verified_at?: string | null
          verifier_version?: string | null
        }
        Update: {
          asked_once?: boolean
          confidence?: number | null
          contract_id?: string
          created_at?: string
          id?: string
          partner_review_status?: string | null
          private_storage_path?: string | null
          proof_type?: string
          reason_code?: string | null
          retry_count?: number
          review_note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["proof_status"]
          text_evidence?: string | null
          user_id?: string
          verified_at?: string | null
          verifier_version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "proof_submissions_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proof_submissions_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "contract_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          alarm_id: string | null
          answer_given: string | null
          correct: boolean
          created_at: string
          id: string
          question_id: string | null
          subject: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alarm_id?: string | null
          answer_given?: string | null
          correct?: boolean
          created_at?: string
          id?: string
          question_id?: string | null
          subject?: string | null
          user_id: string
        }
        Update: {
          alarm_id?: string | null
          answer_given?: string | null
          correct?: boolean
          created_at?: string
          id?: string
          question_id?: string | null
          subject?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "quiz_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_questions: {
        Row: {
          correct_answer: string
          created_at: string
          difficulty: string
          explanation: string | null
          fact_source: string | null
          id: string
          is_active: boolean
          options: Json | null
          question_text: string
          subject: string
          wake_category: string | null
          wake_only: boolean
        }
        ComputedFields: never
        Insert: {
          correct_answer: string
          created_at?: string
          difficulty?: string
          explanation?: string | null
          fact_source?: string | null
          id?: string
          is_active?: boolean
          options?: Json | null
          question_text: string
          subject: string
          wake_category?: string | null
          wake_only?: boolean
        }
        Update: {
          correct_answer?: string
          created_at?: string
          difficulty?: string
          explanation?: string | null
          fact_source?: string | null
          id?: string
          is_active?: boolean
          options?: Json | null
          question_text?: string
          subject?: string
          wake_category?: string | null
          wake_only?: boolean
        }
        Relationships: []
      }
      recovery_choices: {
        Row: {
          action: string
          completed_at: string | null
          contract_id: string
          created_at: string
          id: string
          reason: string
          restart_minutes: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          completed_at?: string | null
          contract_id: string
          created_at?: string
          id?: string
          reason: string
          restart_minutes?: number | null
          user_id: string
        }
        Update: {
          action?: string
          completed_at?: string | null
          contract_id?: string
          created_at?: string
          id?: string
          reason?: string
          restart_minutes?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recovery_choices_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      recovery_events: {
        Row: {
          created_at: string
          id: string
          original_contract_id: string
          reason: string | null
          recovery_contract_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          original_contract_id: string
          reason?: string | null
          recovery_contract_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          original_contract_id?: string
          reason?: string | null
          recovery_contract_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recovery_events_original_contract_id_fkey"
            columns: ["original_contract_id"]
            isOneToOne: true
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recovery_events_recovery_contract_id_fkey"
            columns: ["recovery_contract_id"]
            isOneToOne: true
            referencedRelation: "daily_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      score_events: {
        Row: {
          created_at: string
          id: string
          idempotency_key: string
          kind: string
          occurred_at: string
          points: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idempotency_key: string
          kind: string
          occurred_at?: string
          points: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          idempotency_key?: string
          kind?: string
          occurred_at?: string
          points?: number
          user_id?: string
        }
        Relationships: []
      }
      streak_shield_uses: {
        Row: {
          created_at: string
          id: string
          used_for: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          used_for: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          used_for?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string | null
          provider: string
          provider_customer_id: string | null
          provider_subscription_id: string
          short_url: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id?: string | null
          provider?: string
          provider_customer_id?: string | null
          provider_subscription_id: string
          short_url?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string | null
          provider?: string
          provider_customer_id?: string | null
          provider_subscription_id?: string
          short_url?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      task_completions: {
        Row: {
          coins_awarded: number
          completed_on: string
          created_at: string
          id: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coins_awarded?: number
          completed_on?: string
          created_at?: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          coins_awarded?: number
          completed_on?: string
          created_at?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_completions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          archived_at: string | null
          archived_prev_active: boolean | null
          archived_reason: string | null
          created_at: string
          duration_days: number
          frequency: string
          icon: string
          id: string
          is_active: boolean
          name: string
          pts: number
          require_scan: boolean
          scan_classes: string[]
          sort_order: number
          started_on: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_prev_active?: boolean | null
          archived_reason?: string | null
          created_at?: string
          duration_days?: number
          frequency?: string
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          pts?: number
          require_scan?: boolean
          scan_classes?: string[]
          sort_order?: number
          started_on?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived_at?: string | null
          archived_prev_active?: boolean | null
          archived_reason?: string | null
          created_at?: string
          duration_days?: number
          frequency?: string
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          pts?: number
          require_scan?: boolean
          scan_classes?: string[]
          sort_order?: number
          started_on?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trust_events: {
        Row: {
          id: string
          kept: boolean
          kind: string
          occurred_at: string
          ref_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          kept: boolean
          kind: string
          occurred_at?: string
          ref_id: string
          user_id: string
        }
        Update: {
          id?: string
          kept?: boolean
          kind?: string
          occurred_at?: string
          ref_id?: string
          user_id?: string
        }
        Relationships: []
      }
      unlock_rewards: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          reward_key: string
          unlocked_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          reward_key: string
          unlocked_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          reward_key?: string
          unlocked_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vision_verifications: {
        Row: {
          created_at: string
          detections: NonNullable<Json>
          id: string
          kind: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detections?: NonNullable<Json>
          id?: string
          kind: string
          source?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          detections?: NonNullable<Json>
          id?: string
          kind?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      wake_delivery_log: {
        Row: {
          detail: string | null
          event_id: string | null
          id: number
          kind: string
          occurred_at: string
        }
        ComputedFields: never
        Insert: {
          detail?: string | null
          event_id?: string | null
          id?: never
          kind: string
          occurred_at?: string
        }
        Update: {
          detail?: string | null
          event_id?: string | null
          id?: never
          kind?: string
          occurred_at?: string
        }
        Relationships: []
      }
      wake_offline_claims: {
        Row: {
          accepted: boolean
          alarm_id: string
          awarded: number
          client_now: string
          elapsed_ms: number
          event_id: string | null
          id: string
          received_at: string
          result: string
          scheduled_for: string
          solved_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted?: boolean
          alarm_id: string
          awarded?: number
          client_now: string
          elapsed_ms: number
          event_id?: string | null
          id?: string
          received_at?: string
          result: string
          scheduled_for: string
          solved_at: string
          user_id: string
        }
        Update: {
          accepted?: boolean
          alarm_id?: string
          awarded?: number
          client_now?: string
          elapsed_ms?: number
          event_id?: string | null
          id?: string
          received_at?: string
          result?: string
          scheduled_for?: string
          solved_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wake_push_outbox: {
        Row: {
          accepted_at: string | null
          attempts: number
          event_id: string
          id: string
          last_error: string | null
          lease_token: string | null
          lease_until: string | null
          retry_at: string
          round: number
          status: string
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          attempts?: number
          event_id: string
          id?: string
          last_error?: string | null
          lease_token?: string | null
          lease_until?: string | null
          retry_at?: string
          round: number
          status?: string
          subscription_id: string
        }
        Update: {
          accepted_at?: string | null
          attempts?: number
          event_id?: string
          id?: string
          last_error?: string | null
          lease_token?: string | null
          lease_until?: string | null
          retry_at?: string
          round?: number
          status?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wake_push_outbox_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "alarm_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wake_push_outbox_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "wake_push_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      wake_push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth_key?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      wake_question_history: {
        Row: {
          cycle: number
          issued_at: string
          question_hash: string
          question_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cycle?: number
          issued_at?: string
          question_hash: string
          question_type: string
          user_id: string
        }
        Update: {
          cycle?: number
          issued_at?: string
          question_hash?: string
          question_type?: string
          user_id?: string
        }
        Relationships: []
      }
      wake_typing_sentences: {
        Row: {
          body: string
          difficulty: number
          id: number
          lang: string
        }
        ComputedFields: never
        Insert: {
          body: string
          difficulty: number
          id?: never
          lang: string
        }
        Update: {
          body?: string
          difficulty?: number
          id?: never
          lang?: string
        }
        Relationships: []
      }
      workout_proof_attempts: {
        Row: {
          created_at: string
          id: string
          reason: string | null
          task_id: string
          user_id: string
          verified: boolean
          workout_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reason?: string | null
          task_id: string
          user_id: string
          verified: boolean
          workout_type: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string | null
          task_id?: string
          user_id?: string
          verified?: boolean
          workout_type?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_profiles: {
        Row: {
          avatar_url: string | null
          coins: number | null
          display_name: string | null
          id: string | null
          longest_streak: number | null
          streak: number | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          coins?: number | null
          display_name?: never
          id?: string | null
          longest_streak?: number | null
          streak?: number | null
          username?: never
        }
        Update: {
          avatar_url?: string | null
          coins?: number | null
          display_name?: never
          id?: string | null
          longest_streak?: number | null
          streak?: number | null
          username?: never
        }
        Relationships: []
      }
      wake_daily_monitor: {
        Row: {
          day: string | null
          kind: string | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      accept_accountability_invite: {
        Args: { _token_hash: string }
        Returns: string
      }
      acct_active_partner: {
        Args: { _uid: string }
        Returns: {
          connection_id: string
          partner_id: string
        }[]
      }
      acct_connection_active_for: {
        Args: { _connection_id: string; _uid: string }
        Returns: boolean
      }
      acct_garden_for: { Args: { _uid: string }; Returns: Json }
      acct_garden_score: { Args: Record<PropertyKey, never>; Returns: Json }
      acct_is_party: {
        Args: { _connection: string; _uid: string }
        Returns: boolean
      }
      acct_pair_streak: { Args: Record<PropertyKey, never>; Returns: Json }
      acct_partner_checkin_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      acct_partner_garden_stage: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      acct_revoke_my_invites: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      acct_send_cheer: { Args: { _kind: string }; Returns: boolean }
      acct_user_today: { Args: { _uid: string }; Returns: string }
      acct_weekly_report: { Args: Record<PropertyKey, never>; Returns: Json }
      activate_axen_plan: { Args: { _answers: Json }; Returns: undefined }
      apply_daily_penalty: {
        Args: Record<PropertyKey, never>
        Returns: {
          coins: number
          penalized: boolean
        }[]
      }
      award_contract: {
        Args: { _contract_id: string }
        Returns: {
          already_awarded: boolean
          coins: number
          xp: number
        }[]
      }
      axen_apply_coin_decay: { Args: { _uid: string }; Returns: number }
      axen_award_completion_coins: {
        Args: { _id: string; _slot?: number; _source: string; _uid: string }
        Returns: number
      }
      axen_completion_reward_config: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      axen_daily_coin_room: { Args: { _uid: string }; Returns: number }
      axen_finalize_comeback: {
        Args: { _contract_id: string }
        Returns: boolean
      }
      axen_is_priority_habit: { Args: { _name: string }; Returns: boolean }
      axen_is_server_write: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      axen_public_display_name: {
        Args: { _display_name: string; _user_id: string }
        Returns: string
      }
      axen_real_best_streak: { Args: { _uid: string }; Returns: number }
      axen_reward_local_day: { Args: { _uid: string }; Returns: string }
      axen_run_coin_decay_all: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      axen_user_local_day: { Args: { _uid: string }; Returns: string }
      buy_streak_shield: {
        Args: Record<PropertyKey, never>
        Returns: {
          coins: number
          shields: number
        }[]
      }
      cancel_pact: { Args: { _id: string }; Returns: string }
      check_my_comebacks: { Args: Record<PropertyKey, never>; Returns: number }
      claim_streak_milestones: {
        Args: Record<PropertyKey, never>
        Returns: {
          coins: number
          milestone: number
          newly_awarded: boolean
        }[]
      }
      complete_alarm: {
        Args: { _alarm_id: string; _reward?: number }
        Returns: {
          awarded: number
          coins: number
        }[]
      }
      complete_focus_music_session: {
        Args: { _intensity: string; _minutes: number; _session_token: string }
        Returns: {
          awarded: number
          coins: number
          minutes: number
        }[]
      }
      complete_focus_session: {
        Args: { _blocked_apps?: string[]; _lock_mode?: string; _tier: string }
        Returns: {
          awarded: number
          coins: number
          minutes: number
        }[]
      }
      complete_task: {
        Args: { _task_id: string }
        Returns: {
          awarded: number
          coins: number
          longest_streak: number
          streak: number
        }[]
      }
      complete_top_task: {
        Args: { _slot: number }
        Returns: {
          all_done: boolean
          awarded: number
          coins: number
        }[]
      }
      complete_wake_protocol: {
        Args: { _slot: string; _task_id?: string }
        Returns: {
          awarded: number
          coins: number
          longest_streak: number
          streak: number
        }[]
      }
      complete_wake_selfie: {
        Args: { _tz: string; _uid: string }
        Returns: {
          awarded: number
          coins: number
          longest_streak: number
          result: string
          streak: number
        }[]
      }
      complete_workout_with_proof: {
        Args: { _task_id: string; _uid: string; _workout_type: string }
        Returns: {
          awarded: number
          coins: number
          longest_streak: number
          streak: number
        }[]
      }
      complete_zen_session:
        | {
            Args: { _minutes: number }
            Returns: {
              awarded: number
              coins: number
              minutes: number
            }[]
          }
        | {
            Args: { _session_id: string }
            Returns: {
              awarded: number
              coins: number
              minutes: number
              result: string
            }[]
          }
      consume_milestone_seal_shines: {
        Args: Record<PropertyKey, never>
        Returns: {
          milestone: number
        }[]
      }
      create_accountability_invite: {
        Args: { _token_hash: string }
        Returns: string
      }
      end_contract_session: {
        Args: { _reason: string; _session_id: string }
        Returns: {
          client_instance_id: string | null
          contract_id: string
          created_at: string
          elapsed_seconds: number | null
          ended_at: string | null
          exit_reason: string | null
          expected_end_at: string
          id: string
          session_status: Database["public"]["Enums"]["contract_session_status"]
          started_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "contract_sessions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      ensure_app_trial: {
        Args: Record<PropertyKey, never>
        Returns: {
          trial_ends_at: string
          trial_started_at: string
        }[]
      }
      finalize_contract_and_award: {
        Args: { _contract_id: string }
        Returns: {
          coin_balance: number
          coins: number
          result: string
          xp: number
          xp_total: number
        }[]
      }
      get_daily_coin_rewards: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_entitlement: {
        Args: Record<PropertyKey, never>
        Returns: {
          access_status: string
          current_period_end: string
          is_premium: boolean
          plan: string
          premium_access: boolean
          remaining_seconds: number
          server_now: string
          subscription_provider: string
          subscription_status: string
          trial_day: number
          trial_ends_at: string
          trial_started_at: string
        }[]
      }
      get_my_accountability: {
        Args: Record<PropertyKey, never>
        Returns: {
          connection_id: string
          i_muted: boolean
          my_sharing: boolean
          partner_avatar: string
          partner_name: string
          partner_sharing: boolean
          since: string
        }[]
      }
      get_my_milestone_seals: {
        Args: Record<PropertyKey, never>
        Returns: {
          milestone: number
          unlocked_at: string
        }[]
      }
      get_nudge_suggestions: {
        Args: Record<PropertyKey, never>
        Returns: {
          category: string
          template_id: string
          text: string
        }[]
      }
      get_or_create_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_pact_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          daily_target: number
          last_nudge: string
          last_nudge_at: string
          me_done_today: number
          me_streak: number
          me_total_today: number
          pact_id: string
          partner_avatar: string
          partner_done_today: number
          partner_id: string
          partner_name: string
          partner_streak: number
          partner_total_today: number
          role: string
          stake_coins: number
        }[]
      }
      get_partner_contract_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          started_at: string
          status: Database["public"]["Enums"]["contract_status"]
          title: string
        }[]
      }
      get_partner_reviews: {
        Args: Record<PropertyKey, never>
        Returns: {
          asked_once: boolean
          elapsed_minutes: number
          evidence: string
          owner_name: string
          planned_minutes: number
          proof_id: string
          proof_type: string
          review_status: string
          submitted_at: string
          title: string
        }[]
      }
      get_partner_today: {
        Args: Record<PropertyKey, never>
        Returns: {
          local_day: string
          partner_id: string
          status: Database["public"]["Enums"]["contract_status"]
        }[]
      }
      get_trust_summary: { Args: Record<PropertyKey, never>; Returns: Json }
      get_verified_rank_coins: {
        Args: { _period?: string; _scope?: string }
        Returns: {
          coins_earned: number
          highest_seal_tier: string
          user_id: string
        }[]
      }
      goal_overview: { Args: Record<PropertyKey, never>; Returns: Json }
      goal_scheduled_count: {
        Args: { _frequency: string; _from: string; _to: string }
        Returns: number
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_premium_access: { Args: { _user_id?: string }; Returns: boolean }
      initialize_trial: {
        Args: Record<PropertyKey, never>
        Returns: {
          trial_claimed: boolean
          trial_ends_at: string
          trial_started_at: string
        }[]
      }
      is_active_partner: { Args: { _other: string }; Returns: boolean }
      leaderboard_scores: {
        Args: { _period: string }
        Returns: {
          points: number
          reached_at: string
          user_id: string
        }[]
      }
      leaderboard_top: {
        Args: {
          _limit?: number
          _offset?: number
          _period?: string
          _scope?: string
        }
        Returns: {
          avatar_url: string
          consistency: number
          country: string
          elite: boolean
          is_me: boolean
          points: number
          rank: number
          user_id: string
          username: string
        }[]
      }
      leave_pact: { Args: { _pact_id: string }; Returns: boolean }
      list_friends: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          coins: number
          direction: string
          display_name: string
          friend_id: string
          friendship_id: string
          longest_streak: number
          status: string
          streak: number
          username: string
        }[]
      }
      log_contract_event: {
        Args: {
          _contract: string
          _from: Database["public"]["Enums"]["contract_status"]
          _kind: string
          _meta?: Json
          _to: Database["public"]["Enums"]["contract_status"]
          _user: string
        }
        Returns: undefined
      }
      mark_goal_celebrated: { Args: { _goal_id: string }; Returns: undefined }
      my_active_partner: { Args: Record<PropertyKey, never>; Returns: string }
      my_leaderboard_position: {
        Args: { _period?: string; _scope?: string }
        Returns: {
          consistency: number
          country: string
          elite: boolean
          in_top100: boolean
          next_milestone: number
          percentile: number
          points: number
          points_to_next: number
          rank: number
          total: number
        }[]
      }
      nudge_receiver_state: {
        Args: { _day: string; _receiver: string }
        Returns: string
      }
      partner_proof_action: {
        Args: { _action: string; _note?: string; _proof_id: string }
        Returns: string
      }
      rank_scan: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_habits: number
          best_habit: string
          best_habit_rate: number
          coin_rank: number
          coins: number
          completions_30d: number
          consistency_30d: number
          longest_streak: number
          percentile: number
          streak: number
          streak_rank: number
          total_users: number
          weakest_habit: string
          weakest_habit_rate: number
        }[]
      }
      rank_verification_badges: {
        Args: { _period?: string; _scope?: string }
        Returns: {
          milestone: number
          user_id: string
        }[]
      }
      recalc_goal: { Args: { _goal_id: string }; Returns: undefined }
      redeem_referral_code: {
        Args: { _code: string }
        Returns: {
          applied: boolean
          coins: number
          reason: string
        }[]
      }
      respond_friend_request: {
        Args: { _accept: boolean; _request_id: string }
        Returns: {
          ok: boolean
          reason: string
        }[]
      }
      revoke_accountability_connection: {
        Args: { _block?: boolean; _connection_id: string }
        Returns: undefined
      }
      save_goal: {
        Args: {
          _category: string
          _goal_id: string
          _plan_duration?: string
          _target_date: string
          _task_ids: string[]
          _title: string
        }
        Returns: string
      }
      save_onboarding_step: {
        Args: { _answers: Json; _step: number }
        Returns: undefined
      }
      save_pact: {
        Args: { _id: string; _payload: Json }
        Returns: {
          accountability_enabled: boolean
          category: string
          coins_awarded: number
          comeback_ends_at: string | null
          comeback_started_at: string | null
          completed_at: string | null
          created_at: string
          deadline_at: string | null
          difficulty: number
          done_criteria: string | null
          evidence_required: string
          expires_at: string | null
          fallback_action: string | null
          goal_id: string | null
          id: string
          is_recovery: boolean
          is_solo: boolean
          local_day: string
          minimum_version: string | null
          obstacles: string | null
          partner_visibility: string
          paused_at: string | null
          planned_seconds: number
          private_note: string | null
          proof_method: string
          recovery_of_id: string | null
          reminder_pref: string
          rescue_seconds: number
          rewarded_at: string | null
          scheduled_at: string
          started_at: string | null
          status: Database["public"]["Enums"]["contract_status"]
          timezone: string
          title: string
          trigger_text: string | null
          updated_at: string
          user_id: string
          version: number
          xp_awarded: number
        }
        SetofOptions: {
          from: "*"
          to: "daily_contracts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_plan_tasks: {
        Args: { _plan_title: string; _tasks: Json }
        Returns: number
      }
      save_wake_plan: {
        Args: { _mode: string; _slot: string; _tone: string }
        Returns: string
      }
      send_accountability_nudge: {
        Args: { _connection_id: string; _kind: string; _message?: string }
        Returns: Json
      }
      send_friend_request: {
        Args: { _username: string }
        Returns: {
          ok: boolean
          reason: string
        }[]
      }
      send_nudge: {
        Args: { _pact_id?: string; _template_id: string }
        Returns: Json
      }
      set_accountability_prefs: {
        Args: { _mute?: boolean; _share?: boolean }
        Returns: undefined
      }
      set_pact_pause: {
        Args: { _id: string; _paused: boolean }
        Returns: string
      }
      start_contract_session: {
        Args: { _client_instance?: string; _contract_id: string }
        Returns: {
          client_instance_id: string | null
          contract_id: string
          created_at: string
          elapsed_seconds: number | null
          ended_at: string | null
          exit_reason: string | null
          expected_end_at: string
          id: string
          session_status: Database["public"]["Enums"]["contract_session_status"]
          started_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "contract_sessions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      start_recovery: {
        Args: { _original_id: string; _reason?: string }
        Returns: {
          accountability_enabled: boolean
          category: string
          coins_awarded: number
          comeback_ends_at: string | null
          comeback_started_at: string | null
          completed_at: string | null
          created_at: string
          deadline_at: string | null
          difficulty: number
          done_criteria: string | null
          evidence_required: string
          expires_at: string | null
          fallback_action: string | null
          goal_id: string | null
          id: string
          is_recovery: boolean
          is_solo: boolean
          local_day: string
          minimum_version: string | null
          obstacles: string | null
          partner_visibility: string
          paused_at: string | null
          planned_seconds: number
          private_note: string | null
          proof_method: string
          recovery_of_id: string | null
          reminder_pref: string
          rescue_seconds: number
          rewarded_at: string | null
          scheduled_at: string
          started_at: string | null
          status: Database["public"]["Enums"]["contract_status"]
          timezone: string
          title: string
          trigger_text: string | null
          updated_at: string
          user_id: string
          version: number
          xp_awarded: number
        }
        SetofOptions: {
          from: "*"
          to: "daily_contracts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      start_zen_reward_session: {
        Args: { _duration_seconds: number }
        Returns: string
      }
      sweep_due_comebacks: { Args: Record<PropertyKey, never>; Returns: number }
      sync_milestone_seals: { Args: { _user_id: string }; Returns: undefined }
      use_streak_shield: {
        Args: Record<PropertyKey, never>
        Returns: {
          applied: boolean
          reason: string
          shields: number
        }[]
      }
      verify_contract_proof: {
        Args: {
          _confidence: number
          _proof_id: string
          _reason: string
          _status: Database["public"]["Enums"]["proof_status"]
          _verifier: string
        }
        Returns: {
          asked_once: boolean
          confidence: number | null
          contract_id: string
          created_at: string
          id: string
          partner_review_status: string | null
          private_storage_path: string | null
          proof_type: string
          reason_code: string | null
          retry_count: number
          review_note: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          session_id: string | null
          status: Database["public"]["Enums"]["proof_status"]
          text_evidence: string | null
          user_id: string
          verified_at: string | null
          verifier_version: string | null
        }
        SetofOptions: {
          from: "*"
          to: "proof_submissions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      wake_claim_offline: {
        Args: {
          _alarm_id: string
          _client_now: string
          _elapsed_ms: number
          _scheduled_for: string
          _solved_at: string
        }
        Returns: Json
      }
      wake_claim_push: { Args: { _limit?: number }; Returns: Json }
      wake_complete_mission: {
        Args: { _event_id: string; _proof: Json; _version: number }
        Returns: Json
      }
      wake_create_occurrence: { Args: { aid: string }; Returns: string }
      wake_event_payload: { Args: { eid: string }; Returns: Json }
      wake_expire_stale_alarms: { Args: { _user_id: string }; Returns: number }
      wake_finalize_offline: {
        Args: { _event_id: string; _solved_at: string }
        Returns: Json
      }
      wake_finalize_solve: { Args: { _event_id: string }; Returns: Json }
      wake_finish_push: {
        Args: { _http: number; _id: string; _lease: string }
        Returns: undefined
      }
      wake_get_state: { Args: Record<PropertyKey, never>; Returns: Json }
      wake_issue_mission: { Args: { eid: string }; Returns: undefined }
      wake_issue_question: { Args: { eid: string }; Returns: undefined }
      wake_next_fire: {
        Args: { at_time?: string; t: string; z: string }
        Returns: string
      }
      wake_save_settings: {
        Args: {
          _difficulty: number
          _enabled: boolean
          _mode: string
          _repeat: boolean
          _sleep: string
          _time: string
          _tone: string
        }
        Returns: Json
      }
      wake_set_mission_options: {
        Args: { _lang: string; _rounds: number }
        Returns: undefined
      }
      wake_slot_reward: { Args: { _slot: string }; Returns: number }
      wake_submit_answer: {
        Args: { _answer: string; _event_id: string; _version: number }
        Returns: Json
      }
      wake_subscribe: {
        Args: { _auth: string; _endpoint: string; _p256dh: string }
        Returns: undefined
      }
      wake_sweep_due: { Args: { _limit?: number }; Returns: number }
      wake_test_alarm: { Args: Record<PropertyKey, never>; Returns: string }
      wake_tier_coins: { Args: { t: string }; Returns: number }
      zen_reward_progress: {
        Args: { _action?: string; _session_id: string }
        Returns: string
      }
    }
    Enums: {
      accountability_status: "active" | "revoked" | "blocked"
      contract_session_status: "active" | "completed" | "abandoned" | "expired"
      contract_status:
        | "draft"
        | "scheduled"
        | "active"
        | "proof_pending"
        | "verified"
        | "rewarded"
        | "missed"
        | "cancelled"
      proof_status:
        | "submitted"
        | "verified"
        | "needs_review"
        | "retry_requested"
        | "rejected"
        | "unavailable"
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
      accountability_status: ["active", "revoked", "blocked"],
      contract_session_status: ["active", "completed", "abandoned", "expired"],
      contract_status: [
        "draft",
        "scheduled",
        "active",
        "proof_pending",
        "verified",
        "rewarded",
        "missed",
        "cancelled",
      ],
      proof_status: [
        "submitted",
        "verified",
        "needs_review",
        "retry_requested",
        "rejected",
        "unavailable",
      ],
    },
  },
} as const
