import { ArrowUpRight, Award, Crown } from "lucide-react";
import { arcs, crew, islands } from "../../constants/content";
import { Nav } from "../layout/Nav";
import { PodiumWords } from "../ui/PodiumWords";

export function Hero({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black sm:min-h-screen">
      <video className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-xl sm:hidden" src="/background.mp4" autoPlay muted loop playsInline />
      <video className="absolute inset-0 h-full w-full object-contain sm:object-cover" src="/background.mp4" autoPlay muted loop playsInline />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/15" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      <Nav setMenuOpen={setMenuOpen} />

      <div id="top" className="relative z-10 flex min-h-[calc(100svh-88px)] items-center px-6 pb-14 sm:min-h-[calc(100vh-88px)] sm:px-10 lg:px-16">
        <div className="max-w-6xl">
          <div className="animate-fade-up mb-6 flex items-center gap-3 lg:mb-8">
            <Crown className="h-4 w-4 text-white/70" />
            <p className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
              Grand Line Pirate Chronicle
            </p>
          </div>

          <h1 className="animate-fade-up-delay-1 font-podium text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.9] tracking-tight">
            <span className="block">
              <PodiumWords text="Set Sail." />
            </span>
            <span className="block">
              <PodiumWords text="Break Fate." />
            </span>
            <span className="block text-[#f4c542]">
              <PodiumWords text="Claim Dawn." />
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 max-w-xl font-inter text-sm leading-relaxed text-white/70 sm:text-base lg:mt-6">
            A cinematic guide to the world of One Piece: every major arc, every Straw Hat, and the islands that turned a
            rubber kid's voyage into a legend.
          </p>

          <div className="animate-fade-up-delay-3 mt-7 flex flex-wrap items-center gap-4 sm:gap-6 lg:mt-8">
            <a href="#sagas" className="group flex items-center gap-2 bg-black px-5 py-3 font-inter text-[11px] uppercase tracking-widest transition hover:bg-neutral-900 sm:px-7 sm:py-4 sm:text-xs">
              EXPLORE SAGAS
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="hidden items-center gap-3 sm:flex">
              <Award className="h-8 w-8 text-white/50" />
              <div className="font-inter text-xs uppercase tracking-wider text-white/60">
                <p>25+ Years</p>
                <p>Adventure Epic</p>
              </div>
            </div>
          </div>

          <div className="animate-fade-up-delay-4 mt-7 flex flex-wrap gap-6 sm:mt-8 sm:gap-12 lg:mt-10 lg:gap-16">
            {[
              [`${arcs.length}`, "Story Arcs"],
              [`${crew.length}`, "Straw Hat Pirates"],
              [`${islands.length}`, "Crew Landfalls"]
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-inter text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{value}</p>
                <p className="mt-1 font-inter text-[9px] uppercase tracking-widest text-white/50 sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">{menuOpen ? "Menu open" : "Menu closed"}</span>
    </section>
  );
}
