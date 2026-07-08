import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { crew } from "../../constants/content";
import { SectionHeader } from "../ui/SectionHeader";
import { PodiumWords } from "../ui/PodiumWords";

export function CrewSection() {
  return (
    <section id="crew" className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <SectionHeader eyebrow="Straw Hat Manifest" title="A Crew Built On Impossible Promises" />
        <p className="max-w-2xl font-inter text-sm leading-relaxed text-white/60 sm:text-base">
          Ten pirates, ten dreams, one ship. Click the arrow to open a character dossier.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {crew.map((member, index) => (
          <article key={member.id} className="border border-white/15 bg-black p-6 transition hover:border-white/40 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="font-inter text-xs uppercase tracking-[0.3em] text-[#f4c542]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-4xl uppercase leading-none sm:text-5xl">
                    <PodiumWords text={member.name} />
                  </h3>
                </div>
                <Link
                  to={`/crew/${member.id}`}
                  aria-label={`Open ${member.name}`}
                  className="group shrink-0 border border-white/20 p-3 transition hover:border-white/60 hover:bg-white hover:text-black"
                >
                  <ArrowUpRight className="h-5 w-5 text-white/60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

