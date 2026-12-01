import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-bold tracking-tight">
          IMR Movie Portal
        </Link>
        <Link href="/movies" className="text-sm font-medium">
          Movies
        </Link>
      </nav>
    </header>
  );
}
