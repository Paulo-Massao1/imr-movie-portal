import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-7 py-14 text-white sm:px-14 sm:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-28 h-80 w-80 rounded-full border-[36px] border-slate-800" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Internet Movies Rental</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Your movie collection, all in one place.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Browse the catalogue and keep your movie records ready for their next showing.
          </p>
          <Link href="/movies" className="mt-8 inline-block rounded-md bg-amber-300 px-6 py-3 font-bold text-slate-950 hover:bg-amber-200">
            Browse movies
          </Link>
        </div>
      </div>
      <p className="mt-6 text-sm text-slate-600">Titles, actors, and release years — all together in the IMR catalogue.</p>
    </section>
  );
}
