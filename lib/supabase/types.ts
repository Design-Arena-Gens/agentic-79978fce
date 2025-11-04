export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_date: string | null;
          created_at: string | null;
          id: string;
          room_id: string | null;
          status: "pending" | "confirmed" | "cancelled";
          user_id: string | null;
        };
        Insert: {
          booking_date?: string | null;
          created_at?: string | null;
          id?: string;
          room_id?: string | null;
          status?: "pending" | "confirmed" | "cancelled";
          user_id?: string | null;
        };
        Update: {
          booking_date?: string | null;
          created_at?: string | null;
          id?: string;
          room_id?: string | null;
          status?: "pending" | "confirmed" | "cancelled";
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_room_id_fkey";
            columns: ["room_id"];
            referencedRelation: "rooms";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bookings_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      facilities: {
        Row: {
          icon_name: string | null;
          id: number;
          name: string;
        };
        Insert: {
          icon_name?: string | null;
          id?: number;
          name: string;
        };
        Update: {
          icon_name?: string | null;
          id?: number;
          name?: string;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          created_at: string | null;
          id: string;
          message: string | null;
          pg_id: string | null;
          status: "new" | "responded";
          user_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          message?: string | null;
          pg_id?: string | null;
          status?: "new" | "responded";
          user_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          message?: string | null;
          pg_id?: string | null;
          status?: "new" | "responded";
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "inquiries_pg_id_fkey";
            columns: ["pg_id"];
            referencedRelation: "pgs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inquiries_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      pg_facilities: {
        Row: {
          facility_id: number | null;
          pg_id: string | null;
        };
        Insert: {
          facility_id?: number | null;
          pg_id?: string | null;
        };
        Update: {
          facility_id?: number | null;
          pg_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "pg_facilities_facility_id_fkey";
            columns: ["facility_id"];
            referencedRelation: "facilities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pg_facilities_pg_id_fkey";
            columns: ["pg_id"];
            referencedRelation: "pgs";
            referencedColumns: ["id"];
          }
        ];
      };
      pg_images: {
        Row: {
          display_order: number | null;
          id: number;
          image_url: string | null;
          is_featured: boolean | null;
          pg_id: string | null;
        };
        Insert: {
          display_order?: number | null;
          id?: number;
          image_url?: string | null;
          is_featured?: boolean | null;
          pg_id?: string | null;
        };
        Update: {
          display_order?: number | null;
          id?: number;
          image_url?: string | null;
          is_featured?: boolean | null;
          pg_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "pg_images_pg_id_fkey";
            columns: ["pg_id"];
            referencedRelation: "pgs";
            referencedColumns: ["id"];
          }
        ];
      };
      pg_pricing: {
        Row: {
          double_rate: number | null;
          maintenance_charges: number | null;
          pg_id: string;
          security_deposit: number | null;
          single_rate: number | null;
          triple_rate: number | null;
        };
        Insert: {
          double_rate?: number | null;
          maintenance_charges?: number | null;
          pg_id: string;
          security_deposit?: number | null;
          single_rate?: number | null;
          triple_rate?: number | null;
        };
        Update: {
          double_rate?: number | null;
          maintenance_charges?: number | null;
          pg_id?: string;
          security_deposit?: number | null;
          single_rate?: number | null;
          triple_rate?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "pg_pricing_pg_id_fkey";
            columns: ["pg_id"];
            referencedRelation: "pgs";
            referencedColumns: ["id"];
          }
        ];
      };
      pgs: {
        Row: {
          address: string | null;
          created_at: string | null;
          description: string | null;
          distance_from_uni: number | null;
          featured_image_url: string | null;
          gender_type: string | null;
          id: string;
          lat: number | null;
          lng: number | null;
          name: string;
          owner_id: string | null;
          status: "pending" | "approved" | "suspended";
          total_capacity: number | null;
        };
        Insert: {
          address?: string | null;
          created_at?: string | null;
          description?: string | null;
          distance_from_uni?: number | null;
          featured_image_url?: string | null;
          gender_type?: string | null;
          id?: string;
          lat?: number | null;
          lng?: number | null;
          name: string;
          owner_id?: string | null;
          status?: "pending" | "approved" | "suspended";
          total_capacity?: number | null;
        };
        Update: {
          address?: string | null;
          created_at?: string | null;
          description?: string | null;
          distance_from_uni?: number | null;
          featured_image_url?: string | null;
          gender_type?: string | null;
          id?: string;
          lat?: number | null;
          lng?: number | null;
          name?: string;
          owner_id?: string | null;
          status?: "pending" | "approved" | "suspended";
          total_capacity?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "pgs_owner_id_fkey";
            columns: ["owner_id"];
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profiles: {
        Row: {
          created_at: string | null;
          full_name: string | null;
          id: string;
          phone: string | null;
          role: "client" | "owner" | "admin";
        };
        Insert: {
          created_at?: string | null;
          full_name?: string | null;
          id: string;
          phone?: string | null;
          role?: "client" | "owner" | "admin";
        };
        Update: {
          created_at?: string | null;
          full_name?: string | null;
          id?: string;
          phone?: string | null;
          role?: "client" | "owner" | "admin";
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
      rooms: {
        Row: {
          has_ac: boolean | null;
          has_attached_bath: boolean | null;
          id: string;
          is_available: boolean | null;
          occupied_beds: number | null;
          pg_id: string | null;
          price: number | null;
          room_number: string | null;
          room_type: "single" | "double" | "triple";
          status: "available" | "occupied" | "maintenance";
          total_beds: number | null;
        };
        Insert: {
          has_ac?: boolean | null;
          has_attached_bath?: boolean | null;
          id?: string;
          is_available?: boolean | null;
          occupied_beds?: number | null;
          pg_id?: string | null;
          price?: number | null;
          room_number?: string | null;
          room_type: "single" | "double" | "triple";
          status?: "available" | "occupied" | "maintenance";
          total_beds?: number | null;
        };
        Update: {
          has_ac?: boolean | null;
          has_attached_bath?: boolean | null;
          id?: string;
          is_available?: boolean | null;
          occupied_beds?: number | null;
          pg_id?: string | null;
          price?: number | null;
          room_number?: string | null;
          room_type?: "single" | "double" | "triple";
          status?: "available" | "occupied" | "maintenance";
          total_beds?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "rooms_pg_id_fkey";
            columns: ["pg_id"];
            referencedRelation: "pgs";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
};
