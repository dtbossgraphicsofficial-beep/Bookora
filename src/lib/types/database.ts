export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AppointmentStatus = "confirmed" | "cancelled" | "completed";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      businesses: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          slug: string;
          category: string;
          description: string;
          phone: string;
          email: string;
          address: string;
          timezone: string;
          currency: string;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          slug: string;
          category?: string;
          description?: string;
          phone?: string;
          email?: string;
          address?: string;
          timezone?: string;
          currency?: string;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          slug?: string;
          category?: string;
          description?: string;
          phone?: string;
          email?: string;
          address?: string;
          timezone?: string;
          currency?: string;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          business_id: string;
          name: string;
          description: string;
          duration_minutes: number;
          price: number;
          currency: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          name: string;
          description?: string;
          duration_minutes: number;
          price: number;
          currency?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          name?: string;
          description?: string;
          duration_minutes?: number;
          price?: number;
          currency?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      business_hours: {
        Row: {
          id: string;
          business_id: string;
          day_of_week: number;
          opening_time: string;
          closing_time: string;
          is_closed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          day_of_week: number;
          opening_time?: string;
          closing_time?: string;
          is_closed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          day_of_week?: number;
          opening_time?: string;
          closing_time?: string;
          is_closed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      customers: {
        Row: {
          id: string;
          business_id: string;
          name: string;
          email: string;
          phone: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          name: string;
          email: string;
          phone: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          name?: string;
          email?: string;
          phone?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      appointments: {
        Row: {
          id: string;
          business_id: string;
          service_id: string;
          customer_id: string;
          start_time: string;
          end_time: string;
          status: AppointmentStatus;
          service_name_snapshot: string;
          duration_minutes_snapshot: number;
          price_snapshot: number;
          currency_snapshot: string;
          customer_note: string | null;
          public_confirmation_token: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          service_id: string;
          customer_id: string;
          start_time: string;
          end_time: string;
          status?: AppointmentStatus;
          service_name_snapshot: string;
          duration_minutes_snapshot: number;
          price_snapshot: number;
          currency_snapshot: string;
          customer_note?: string | null;
          public_confirmation_token?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          service_id?: string;
          customer_id?: string;
          start_time?: string;
          end_time?: string;
          status?: AppointmentStatus;
          service_name_snapshot?: string;
          duration_minutes_snapshot?: number;
          price_snapshot?: number;
          currency_snapshot?: string;
          customer_note?: string | null;
          public_confirmation_token?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      create_booking: {
        Args: {
          p_business_id: string;
          p_service_id: string;
          p_start_time: string;
          p_customer_name: string;
          p_customer_email: string;
          p_customer_phone: string;
          p_customer_note?: string | null;
        };
        Returns: {
          appointment_id: string;
          confirmation_token: string;
          appointment_start: string;
          appointment_end: string;
          appointment_status: AppointmentStatus;
        }[];
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}
