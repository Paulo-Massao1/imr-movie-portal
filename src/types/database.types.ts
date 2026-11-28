export type UserRole = "user" | "admin";

export interface Profile {
  id: string;
  role: UserRole;
}

export interface Movie {
  id: string;
  title: string;
  actors: string[];
  release_year: number;
}
