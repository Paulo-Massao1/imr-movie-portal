/**
 * Description: This page displays the IMR movie catalogue.
 * It requests movie records from the existing backend query.
 * It arranges titles, actors, and release years in responsive cards.
 * It also explains when the collection is empty or cannot be loaded.
 * Input: Movie records returned by getMovies().
 * Processing: Fetches the records and renders an appropriate catalogue state.
 * Output: A responsive movie list, empty message, or error message.
 */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DeleteMovieButton } from "@/components/delete-movie-button";
import type { Movie } from "@/types/database.types";

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch the movie list when the page opens.
  useEffect(() => {
    async function loadMovies() {
      try {
        const response = await fetch("/api/movies");
        if (!response.ok) throw new Error("Unable to load movies");
        const data: Movie[] = await response.json();
        setMovies(data);
      } catch {
        setError(true);
      } finally {
        // Stop showing the loading message whether the request succeeds or fails.
        setLoading(false);
      }
    }
    loadMovies();
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-slate-200 pb-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">Now showing at IMR</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">The movie collection</h1>
          <p className="mt-3 text-slate-600">Browse the titles in our catalogue.</p>
        </div>
        <Link href="/movies/new" className="inline-block rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700">
          + Add movie
        </Link>
      </div>
      {loading ? (
        <p className="mt-8 text-zinc-600">Loading movies...</p>
      ) : error ? (
        <p role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          Movies could not be loaded. Please try again later.
        </p>
      ) : movies.length === 0 ? (
        <p className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 text-zinc-600">
          No movies are available yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie) => (
            <article key={movie.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
                <span className="uppercase tracking-wider text-amber-300">IMR collection</span>
                <span>{movie.release_year}</span>
              </div>
              <div className="p-5">
              <h2 className="text-xl font-semibold text-slate-950">{movie.title}</h2>
              <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-slate-500">Starring</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{movie.actors.join(", ")}</p>
              <Link href={`/movies/${movie.id}/edit`} className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:underline">
                Edit <span className="sr-only">{movie.title}</span>
              </Link>
              <DeleteMovieButton
                id={movie.id}
                title={movie.title}
                onDeleted={(id) => setMovies((currentMovies) => currentMovies.filter((item) => item.id !== id))}
              />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
