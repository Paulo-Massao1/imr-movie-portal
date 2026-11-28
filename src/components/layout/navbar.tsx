import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-bold tracking-tight">
          IMR Movie Portal
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/movies">Movies</Link>
          <Link href="/login">Sign in</Link>
        </div>
      </nav>
    </header>
  );
}
