import { ArrowUpRight } from "lucide-react";
import { img } from "../../utils/img";
import { PodiumWords } from "../ui/PodiumWords";

export function TreasureSection() {
  return (
    <section id="treasure" className="px-6 pb-24 pt-16 sm:px-10 lg:px-16 lg:pb-32">
      <div className="relative grid overflow-hidden border border-white/15 bg-white text-black lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative p-8 sm:p-12 lg:p-16">
          <p className="font-inter text-xs uppercase tracking-[0.3em] text-black/55">Final Island Signal</p>
          <h2 className="mt-5 text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] tracking-tight">
            <PodiumWords text="The treasure is the journey that refuses to kneel." />
          </h2>
          <a href="#top" className="group mt-8 inline-flex items-center gap-2 bg-black px-5 py-3 font-inter text-[11px] uppercase tracking-widest text-white transition hover:bg-neutral-900 sm:px-7 sm:py-4 sm:text-xs">
            BACK TO DECK
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
        <div className="min-h-80 overflow-hidden bg-black lg:min-h-full">
          <img src={img("One_Piece.webp")} alt="One Piece treasure" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

