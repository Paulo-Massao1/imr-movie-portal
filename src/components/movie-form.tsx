/**
 * Description: This component collects details for a new movie.
 * It submits the form to the existing create movie server action.
 * It displays validation and database errors returned by that action.
 * It also allows the user to cancel and return to the catalogue.
 * Input: A title, comma-separated actor names, and release year.
 * Processing: Submits the values and displays the server action feedback.
 * Output: A responsive form with accessible labels and error messages.
 */
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createMovieAction, updateMovieAction } from "@/features/movies/actions";
import { initialMovieActionState, type MovieActionState } from "@/features/movies/types";
import type { Movie } from "@/types/database.types";

export function MovieForm({ movie }: { movie?: Movie }) {
  const [state, setState] = useState<MovieActionState>(initialMovieActionState);
  const [pending, setPending] = useState(false);
  
  const inputClass = "mt-2 w-full rounded-md border border-zinc-300 px-3 py-2.5 focus:border-zinc-700 focus:outline-2 focus:outline-offset-2 focus:outline-zinc-700";

  // The backend action validates and converts the submitted fields.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPending(true);
    try {
      const result = movie
        ? await updateMovieAction(movie.id, initialMovieActionState, formData)
        : await createMovieAction(initialMovieActionState, formData);
      setState(result);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6 rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white p-6 shadow-sm sm:p-8">
      {state.message && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
      <div>
        <label htmlFor="title" className="text-sm font-semibold">Movie title</label>
        <input id="title" name="title" defaultValue={movie?.title} className={inputClass} aria-invalid={!!state.fieldErrors?.title} aria-describedby={state.fieldErrors?.title ? "title-error" : undefined} />
        {state.fieldErrors?.title && <p id="title-error" className="mt-1 text-sm text-red-700">{state.fieldErrors.title[0]}</p>}
      </div>
      <div>
        <label htmlFor="actors" className="text-sm font-semibold">Actors</label>
        <p id="actors-hint" className="mt-1 text-sm text-zinc-600">Separate names with commas.</p>
        <input id="actors" name="actors" defaultValue={movie?.actors.join(", ")} className={inputClass} aria-invalid={!!state.fieldErrors?.actors} aria-describedby={state.fieldErrors?.actors ? "actors-hint actors-error" : "actors-hint"} />
        {state.fieldErrors?.actors && <p id="actors-error" className="mt-1 text-sm text-red-700">{state.fieldErrors.actors[0]}</p>}
      </div>
      <div>
        <label htmlFor="releaseYear" className="text-sm font-semibold">Release year</label>
        <input id="releaseYear" name="releaseYear" type="number" defaultValue={movie?.release_year} className={inputClass} aria-invalid={!!state.fieldErrors?.releaseYear} aria-describedby={state.fieldErrors?.releaseYear ? "year-error" : undefined} />
        {state.fieldErrors?.releaseYear && <p id="year-error" className="mt-1 text-sm text-red-700">{state.fieldErrors.releaseYear[0]}</p>}
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className="rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-700 disabled:opacity-60">{pending ? "Saving..." : movie ? "Save changes" : "Add movie"}</button>
        <Link href="/movies" className="rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50">Cancel</Link>
      </div>
    </form>
  );
}
