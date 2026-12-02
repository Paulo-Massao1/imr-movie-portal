import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-slate-950 text-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="flex items-center gap-3 font-bold tracking-tight">
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400 text-lg text-amber-300">M</span>
          <span>IMR <span className="font-normal text-slate-300">Movie Portal</span></span>
        </Link>
        <Link href="/movies" className="rounded-full border border-slate-600 px-4 py-2 text-sm font-medium hover:border-amber-300 hover:text-amber-300">
          Browse movies
        </Link>
      </nav>
      <div className="filmstrip" aria-hidden="true" />
    </header>
  );
}
