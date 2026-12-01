# IMR Movie Portal

IMR Movie Portal is a full-stack web application for managing a movie catalogue. Users can browse movies and add, edit, or delete records containing a title, cast list, and release year.

## Features

- Movie catalogue with title, actors, and release year
- Create, edit, and delete movie records
- Validated movie data
- Custom navigation bar and company footer
- Responsive web interface

## Technology

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- Zod

## Project Structure

```text
src/
  app/                    Application routes and layouts
  components/layout/      Shared navigation and footer
  features/movies/        Movie validation, queries, actions, and UI
  lib/supabase/           Supabase client configuration
  types/                  Database types
supabase/
  migrations/             Database schema and access policies
```

## Authors and Responsibilities

- **Paulo Massao** - backend development, data validation, and Supabase database
- **Amanuel Tesfatsion** - frontend development, user interface, and responsive styling
