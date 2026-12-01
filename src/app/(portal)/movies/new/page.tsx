/**
 * File: page.tsx
 * Author: Amanuel Tesfatsion
 * Date: November 30, 2026
 * Description: This page presents the add movie feature.
 * It introduces the form to catalogue users.
 * It uses the shared movie form to collect the required details.
 * The form submits to the backend and reports validation feedback.
 * Input: Movie details entered by the user.
 * Processing: Displays the form and delegates submission to it.
 * Output: The add movie page.
 */
import { MovieForm } from "@/components/movie-form";

export default function NewMoviePage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Add movie</h1>
      <p className="mt-4 text-zinc-600">
        Enter the movie details below.
      </p>
      <MovieForm />
    </section>
  );
}
