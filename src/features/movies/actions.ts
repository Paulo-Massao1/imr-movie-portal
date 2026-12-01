/**
 * Author: Paulo Massao
 * Date: November 27, 2026
 * This module implements the required movie create, update, and delete actions.
 * Its inputs are validated movie form data and movie identifiers.
 * It validates every request and executes typed Supabase queries.
 * Its output is safe form feedback, refreshed movie data, or a redirect after success.
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { movieIdSchema, movieSchema, parseActorList } from "./schema";
import type { MovieActionState } from "./types";

function validateMovieForm(formData: FormData) {
  return movieSchema.safeParse({
    actors: parseActorList(formData.get("actors")),
    releaseYear: formData.get("releaseYear"),
    title: formData.get("title"),
  });
}

export async function createMovieAction(
  _previousState: MovieActionState,
  formData: FormData,
): Promise<MovieActionState> {
  const result = validateMovieForm(formData);

  if (!result.success) {
    return {
      success: false,
      message: "Review the highlighted fields.",
      fieldErrors: result.error.flatten().fieldErrors,
    };
  }

  const supabase = createClient();
  const { error } = await supabase.from("movies").insert({
    actors: result.data.actors,
    release_year: result.data.releaseYear,
    title: result.data.title,
  });

  if (error) {
    return { success: false, message: "Unable to add the movie." };
  }

  revalidatePath("/movies");
  redirect("/movies");
}

export async function updateMovieAction(
  movieId: string,
  _previousState: MovieActionState,
  formData: FormData,
): Promise<MovieActionState> {
  const id = movieIdSchema.safeParse(movieId);
  const movie = validateMovieForm(formData);

  if (!id.success) {
    return { success: false, message: id.error.issues[0].message };
  }

  if (!movie.success) {
    return {
      success: false,
      message: "Review the highlighted fields.",
      fieldErrors: movie.error.flatten().fieldErrors,
    };
  }

  const supabase = createClient();
  const { error } = await supabase
    .from("movies")
    .update({
      actors: movie.data.actors,
      release_year: movie.data.releaseYear,
      title: movie.data.title,
    })
    .eq("id", id.data);

  if (error) {
    return { success: false, message: "Unable to update the movie." };
  }

  revalidatePath("/movies");
  redirect("/movies");
}

export async function deleteMovieAction(
  movieId: string,
): Promise<MovieActionState> {
  const id = movieIdSchema.safeParse(movieId);

  if (!id.success) {
    return { success: false, message: id.error.issues[0].message };
  }

  const supabase = createClient();
  const { error } = await supabase.from("movies").delete().eq("id", id.data);

  if (error) {
    return { success: false, message: "Unable to delete the movie." };
  }

  revalidatePath("/movies");
  return { success: true, message: "Movie deleted." };
}
