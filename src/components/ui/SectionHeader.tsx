import { PodiumWords } from "./PodiumWords";

export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-inter text-xs uppercase tracking-[0.3em] text-[#f4c542]">{eyebrow}</p>
      <h2 className="mt-4 max-w-5xl text-[clamp(2.7rem,7vw,6.5rem)] uppercase leading-[0.9] tracking-tight">
        <PodiumWords text={title} />
      </h2>
    </div>
  );
}

