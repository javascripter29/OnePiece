import { ArrowUpRight, X } from "lucide-react";
import { navLinks } from "../../constants/navigation";

export function MobileMenu({ menuOpen, closeMenu }: { menuOpen: boolean; closeMenu: () => void }) {
  return (
    <div className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-sm transition-all duration-500 md:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <a href="#top" onClick={closeMenu} className="font-podium text-2xl font-bold uppercase tracking-wider sm:text-3xl">
          ONEPIECE
        </a>
        <button type="button" aria-label="Close menu" onClick={closeMenu}>
          <X className="h-7 w-7" />
        </button>
      </div>

      <div className="flex h-[calc(100vh-88px)] flex-col items-center justify-center gap-8 px-6">
        <div className="flex flex-col items-center gap-5">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={closeMenu}
              className="font-podium text-4xl uppercase transition-all duration-500 sm:text-5xl"
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)"
              }}
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#treasure"
          onClick={closeMenu}
          className="group flex items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest transition-all duration-500 hover:border-white/60 hover:bg-white/10"
          style={{
            transitionDelay: `${navLinks.length * 80 + 100}ms`,
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(20px)"
          }}
        >
          FIND THE ONE PIECE
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

