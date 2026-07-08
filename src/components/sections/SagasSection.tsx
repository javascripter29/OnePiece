import { Link } from "react-router-dom";
import { arcs } from "../../constants/content";
import { SectionHeader } from "../ui/SectionHeader";
import { PodiumWords } from "../ui/PodiumWords";

export function SagasSection() {
  return (
    <section id="sagas" className="relative overflow-hidden px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <SectionHeader eyebrow="Log Pose Records" title="Sagas That Change The Sea" />
      <div className="mt-10 grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 xl:grid-cols-4">
        {arcs.map((arc, index) => (
          <Link key={arc.id} to={`/arcs/${arc.id}`} className="group min-h-64 bg-black p-6 text-left transition hover:bg-white hover:text-black sm:p-8">
            <div className="flex h-full min-h-48 flex-col justify-end">
              <p className="font-inter text-xs uppercase tracking-[0.3em] text-[#f4c542] group-hover:text-black/50">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-4xl uppercase leading-none transition group-hover:text-black sm:text-5xl">
                <PodiumWords text={arc.title} />
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

