/**
 * File: delete-movie-button.tsx
 * Author: Amanuel Tesfatsion
 * Date: November 30, 2026
 * Description: This component lets a user delete a movie.
 * It asks for confirmation before submitting the request.
 * It calls the existing server action to remove the movie.
 * It reports failures and updates the list after a successful deletion.
 * Input: The movie ID, title, and a callback to update the list.
 * Processing: Confirms the request and calls the delete action.
 * Output: A delete button and an error message when needed.
 */
"use client";

import { useState } from "react";
import { deleteMovieAction } from "@/features/movies/actions";

export function DeleteMovieButton({ id, title, onDeleted }: {
  id: string;
  title: string;
  onDeleted: (id: string) => void;
}) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // Only delete after the user confirms the selected movie.
  async function handleDelete() {
    if (!window.confirm(`Delete "${title}"?`)) return;

    setError("");
    setDeleting(true);
    try {
      const result = await deleteMovieAction(id);
      if (result.success) {
        onDeleted(id);
      } else {
        setError(result.message || "Unable to delete the movie.");
      }
    } catch {
      setError("Unable to delete the movie. Please try again.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="mt-3">
      <button type="button" onClick={handleDelete} disabled={deleting} className="text-sm font-semibold text-red-700 hover:underline disabled:opacity-60">
        {deleting ? "Deleting..." : "Delete"} <span className="sr-only">{title}</span>
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
