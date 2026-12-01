/**
 * Author: Paulo Massao
 * Date: November 27, 2026
 * This module describes the public Supabase database used by the IMR portal.
 * Its input is the schema defined by the SQL migration.
 * It provides typed rows, inserts, and updates to the application data layer.
 * Its output is compile-time type safety for movie records.
 */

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
      movies: {
        Row: {
          actors: string[];
          id: string;
          release_year: number;
          title: string;
        };
        Insert: {
          actors: string[];
          id?: string;
          release_year: number;
          title: string;
        };
        Update: {
          actors?: string[];
          id?: string;
          release_year?: number;
          title?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Movie = Database["public"]["Tables"]["movies"]["Row"];
