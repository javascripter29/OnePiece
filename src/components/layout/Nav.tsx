import { ArrowUpRight } from "lucide-react";
import { navLinks } from "../../constants/navigation";

export function Nav({ setMenuOpen }: { setMenuOpen: (open: boolean) => void }) {
  return (
    <nav className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
      <a href="#top" className="font-podium text-2xl font-bold uppercase tracking-wider sm:text-3xl">
        ONEPIECE
      </a>

      <div className="hidden items-center gap-8 md:flex lg:gap-12">
        {navLinks.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="font-inter text-sm uppercase tracking-widest text-white/80 transition hover:text-white">
            {link}
          </a>
        ))}
      </div>

      <a href="#treasure" className="group hidden items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest transition hover:border-white/60 hover:bg-white/10 md:flex">
        FIND THE ONE PIECE
        <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>

      <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)} className="space-y-1.5 md:hidden">
        <div className="h-0.5 w-6 bg-white" />
        <div className="h-0.5 w-6 bg-white" />
        <div className="h-0.5 w-4 bg-white" />
      </button>
    </nav>
  );
}

