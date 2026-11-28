# IMR Movie Portal

Full-stack movie database portal for the Internet Movies Rental assignment. The application uses Next.js, TypeScript, Supabase, and Tailwind CSS.

## Assignment scope

- Static navbar and company footer
- Authenticated movie list with title, actors, and release year
- Administrator-only add, edit, and delete operations
- Input validation for movie data
- Supabase database and authentication

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add the Supabase values.
3. Run the SQL migration in `supabase/migrations` against the Supabase project.
4. Start the application with `npm run dev`.

## Project structure

```text
src/
  app/                    Next.js routes and layouts
  components/layout/      Shared navbar and footer
  features/auth/          Authentication actions and role checks
  features/movies/        Movie validation, data access, actions, and UI
  lib/supabase/           Browser and server Supabase clients
  types/                  Shared generated database types
supabase/
  migrations/             Database schema and row-level security
  seed.sql                Optional development records
```

## Required code documentation

Before submission, each contributor must add their real name and the completion date to the header comments of the files they own. Major sections should have short comments where the purpose is not already clear from the code.
