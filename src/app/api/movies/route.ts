/**
 * Description: This route supplies the movie catalogue to the page.
 * It calls the existing server-side movie query.
 * It returns the movie records as JSON when the query succeeds.
 * It returns an error response when the database cannot be reached.
 * Input: A GET request from the movie page.
 * Processing: Fetches movie records using getMovies().
 * Output: Movie data or an error response.
 */
import { getMovies } from "@/features/movies/queries";

export async function GET() {
  try {
    const movies = await getMovies();
    return Response.json(movies);
  } catch {
    return Response.json({ error: "Unable to load movies." }, { status: 500 });
  }
}
