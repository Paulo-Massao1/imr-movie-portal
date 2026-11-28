import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center gap-6 px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
        Internet Movies Rental
      </p>
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Manage the IMR movie database.
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-zinc-600">
        Browse movie titles, actors, and release years. Authorized administrators
        can add, edit, and delete records.
      </p>
      <Link
        href="/movies"
        className="rounded-md bg-zinc-900 px-5 py-3 font-medium text-white hover:bg-zinc-700"
      >
        View movies
      </Link>
    </section>
  );
}
