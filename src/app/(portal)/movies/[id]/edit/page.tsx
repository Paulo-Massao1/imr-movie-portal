/**
 * Description: This page lets a user edit an existing movie.
 * It looks up the movie using the identifier in the URL.
 * It passes the current details to the shared movie form.
 * It explains when the movie cannot be found or loaded.
 * Input: A movie identifier from the URL.
 * Processing: Retrieves the movie and prepares its form.
 * Output: An edit form or a helpful message.
 */
import Link from "next/link";
import { MovieForm } from "@/components/movie-form";
import { getMovieById } from "@/features/movies/queries";
import type { Movie } from "@/types/database.types";

// Wait for the movie lookup before displaying this page.
export const instant = false;

export default async function EditMoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let movie: Movie | null;

  try {
    movie = await getMovieById(id);
  } catch {
    return <section className="mx-auto max-w-2xl px-6 py-12"><h1 className="text-3xl font-bold">Unable to load movie</h1><p className="mt-4 text-zinc-600">Please try again later.</p><Link href="/movies" className="mt-5 inline-block text-blue-700 underline">Back to movies</Link></section>;
  }

  if (!movie) {
    return <section className="mx-auto max-w-2xl px-6 py-12"><h1 className="text-3xl font-bold">Movie not found</h1><p className="mt-4 text-zinc-600">This movie does not exist.</p><Link href="/movies" className="mt-5 inline-block text-blue-700 underline">Back to movies</Link></section>;
  }

  return (
      <section className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight">
          Edit movie
        </h1>
        <p className="mt-4 text-zinc-600">
          Update the movie details below.
        </p>
        <MovieForm movie={movie} />
      </section>
    );
}
