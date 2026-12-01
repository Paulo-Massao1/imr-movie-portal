/**
 * Author: Paulo Massao
 * Date: November 27, 2026
 * This module defines the response contract used by movie server actions.
 * Its inputs are validation failures or database operation results.
 * It organizes general feedback and field-specific messages for the interface.
 * Its output is a stable state object that frontend forms can render safely.
 */

export type MovieFieldErrors = {
  actors?: string[];
  releaseYear?: string[];
  title?: string[];
};

export type MovieActionState = {
  fieldErrors?: MovieFieldErrors;
  message?: string;
  success: boolean;
};

export const initialMovieActionState: MovieActionState = {
  success: false,
};
