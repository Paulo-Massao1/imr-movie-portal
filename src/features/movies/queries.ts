/**
 * Author: Paulo Massao
 * Date: November 27, 2026
 * This data access module reads the movie records required by the list page.
 * Its input is an optional validated movie identifier.
 * It requests only the title, actors, release year, and identifier required by the UI.
 * Its output is an ordered movie list or one matching movie record.
 */

import "server-only";

import { createClient } from "@/lib/supabase/client";
import type { Movie } from "@/types/database.types";
import { movieIdSchema } from "./schema";

const movieColumns = "id, title, actors, release_year";

export async function getMovies(): Promise<Movie[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("movies")
    .select(movieColumns)
    .order("title", { ascending: true });

  if (error) {
    throw new Error("Unable to load movies.");
  }

  return data;
}

export async function getMovieById(movieId: string): Promise<Movie | null> {
  const id = movieIdSchema.safeParse(movieId);

  if (!id.success) {
    return null;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("movies")
    .select(movieColumns)
    .eq("id", id.data)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the selected movie.");
  }

  return data;
}
