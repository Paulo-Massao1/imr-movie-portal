export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-bold text-white">IMR <span className="font-normal text-slate-400">Movie Portal</span></p>
          <p className="mt-2 text-sm">Internet Movies Rental Company</p>
          <a
            href="mailto:contact@imrmovieportal.com"
            className="mt-1 inline-block text-sm hover:text-amber-300"
          >
            contact@imrmovieportal.com
          </a>
        </div>
        <div className="text-sm leading-6 sm:text-right">
          <p>Created by Amanuel &amp; Paulo</p>
          <p className="text-slate-400">Copyright 2026 IMR Movie Portal</p>
        </div>
      </div>
    </footer>
  );
}
