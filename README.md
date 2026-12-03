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
  app/
    page.tsx                     Home page
    layout.tsx                   Shared page layout
    globals.css                  Global styles
    (portal)/movies/
      page.tsx                   Movie catalogue
      new/page.tsx               Add movie page
      [id]/edit/page.tsx         Edit movie page
    api/movies/route.ts          API route for the movie list
  components/
    layout/
      navbar.tsx                 Shared navigation
      footer.tsx                 Company and project information
    movie-form.tsx               Form shared by add and edit pages
    delete-movie-button.tsx      Delete confirmation and feedback
  features/movies/
    queries.ts                   Read movie records
    actions.ts                   Create, update, and delete actions
    schema.ts                    Movie validation
    types.ts                     Action response types
  lib/supabase/client.ts         Supabase client configuration
  types/database.types.ts        Database types
supabase/
  migrations/
    0001_initial_schema.sql      Database schema and access policies
```

## Authors and Responsibilities

- **Paulo Massao** - backend development, data validation, and Supabase database
- **Amanuel Tesfatsion** - frontend development, user interface, and responsive styling
