import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-28 pb-20 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-display text-xs font-600 tracking-widest uppercase text-trail-green mb-4">
          404
        </p>
        <h1 className="font-display text-5xl sm:text-7xl font-800 uppercase tracking-widest mb-6">
          Side ikke funnet
        </h1>
        <p className="text-surface-dark/60 text-lg mb-10">
          Stien du leter etter finnes ikke – men det gjør vi!
        </p>
        <Link
          href="/"
          className="inline-block font-display text-sm font-600 tracking-widest uppercase bg-surface-dark text-white px-8 py-3 hover:bg-trail-green transition-colors"
        >
          Tilbake til start
        </Link>
      </div>
    </div>
  );
}
