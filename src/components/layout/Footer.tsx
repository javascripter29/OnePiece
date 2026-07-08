import { navLinks } from "../../constants/navigation";

export function Footer() {
  return (
    <footer className="border-t border-white/15 px-6 py-12 sm:px-10 lg:px-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr_0.8fr] lg:items-end">
        <div>
          <p className="font-podium text-4xl uppercase tracking-wider sm:text-5xl">ONEPIECE</p>
          <p className="mt-4 max-w-sm font-inter text-sm leading-relaxed text-white/55">
            A fan-made Grand Line dossier built around arcs, islands, and the Straw Hat promise.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="bg-black px-5 py-4 font-inter text-xs uppercase tracking-widest text-white/70 transition hover:bg-white hover:text-black"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="lg:text-right">
          <p className="font-inter text-[10px] uppercase tracking-[0.3em] text-[#f4c542]">Grand Line Archive</p>
          <p className="mt-3 font-inter text-xs uppercase tracking-widest text-white/40">Set sail. Break fate. Claim dawn.</p>
        </div>
      </div>
    </footer>
  );
}

