import { Link } from "react-router-dom";
import { islands } from "../../constants/content";
import { slugify } from "../../utils/slugify";
import { SectionHeader } from "../ui/SectionHeader";
import { PodiumWords } from "../ui/PodiumWords";

export function WorldSection() {
  return (
    <section id="world" className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="grid gap-12 border-y border-white/15 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <SectionHeader eyebrow="New World Pressure" title="Every Island Has Its Own Rules" />
        </div>
        <p className="max-w-2xl font-inter text-sm leading-relaxed text-white/60 sm:text-base">
          Major islands and places reached by Luffy's voyage, presented as compact field cards rather than detail pages.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {islands.map((island, index) => (
          <Link
            key={island.name}
            to={`/islands/${slugify(island.name)}`}
            className="group min-h-56 border border-white/15 bg-black p-5 transition hover:border-white/60 hover:bg-white hover:text-black"
          >
            <div className="flex min-h-44 flex-col justify-end">
              <p className="font-inter text-xs uppercase tracking-[0.3em] text-[#f4c542]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-3xl uppercase leading-none transition group-hover:text-black">
                <PodiumWords text={island.name} />
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

