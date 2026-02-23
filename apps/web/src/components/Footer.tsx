import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white/40 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-white text-lg font-bold tracking-widest uppercase">
              Tallodden Bike Park
            </p>
            <p className="text-sm mt-1">Norges råeste stinettverk</p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm font-display tracking-widest uppercase">
            <Link href="/" className="hover:text-white transition-colors">
              Hjem
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Nyheter
            </Link>
            <Link
              href="/gallery"
              className="hover:text-white transition-colors"
            >
              Galleri
            </Link>
          </nav>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-sm">
          <p>© {new Date().getFullYear()} Tallodden Bike Park. Alle rettigheter forbeholdt.</p>
        </div>
      </div>
    </footer>
  );
}
