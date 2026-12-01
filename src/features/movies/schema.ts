/**
 * Author: Paulo Massao
 * Date: November 27, 2026
 * This module validates movie data before it reaches the database.
 * Its inputs are a title, a list of actors, and a release year from a form.
 * It trims text and enforces required values plus a realistic integer year.
 * Its output is a typed movie payload or field-specific validation errors.
 */

import { z } from "zod";

const earliestMovieYear = 1888;
const latestAcceptedYear = new Date().getFullYear() + 1;

export const movieSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a movie title.")
    .max(200, "The title must be 200 characters or fewer."),
  actors: z
    .array(z.string().trim().min(1, "Actor names cannot be empty."))
    .min(1, "Enter at least one actor."),
  releaseYear: z.coerce
    .number("Enter a valid release year.")
    .int("The release year must be a whole number.")
    .min(earliestMovieYear, `The release year cannot be before ${earliestMovieYear}.`)
    .max(latestAcceptedYear, `The release year cannot be after ${latestAcceptedYear}.`),
});

export const movieIdSchema = z.uuid("The movie identifier is invalid.");

export type MovieInput = z.infer<typeof movieSchema>;

export function parseActorList(value: FormDataEntryValue | null): string[] {
  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((actor) => actor.trim())
    .filter(Boolean);
}
