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
      <h1 className="text-3xl font-bold tracking-tight">Movies</h1>
      <p className="mt-3 text-zinc-600">Browse the IMR movie collection.</p>
      <Link href="/movies/new" className="mt-5 inline-block rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-700">
        Add movie
      </Link>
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
            <article key={movie.id} className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-zinc-500">{movie.release_year}</p>
              <h2 className="mt-2 text-xl font-semibold text-zinc-900">{movie.title}</h2>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-zinc-500">Actors</p>
              <p className="mt-2 text-sm leading-6 text-zinc-700">{movie.actors.join(", ")}</p>
              <Link href={`/movies/${movie.id}/edit`} className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:underline">
                Edit <span className="sr-only">{movie.title}</span>
              </Link>
              <DeleteMovieButton
                id={movie.id}
                title={movie.title}
                onDeleted={(id) => setMovies((currentMovies) => currentMovies.filter((item) => item.id !== id))}
              />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
