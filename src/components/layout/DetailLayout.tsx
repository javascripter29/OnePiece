import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ImageFrame } from "../ui/ImageFrame";
import { PodiumWords } from "../ui/PodiumWords";

export function DetailLayout({
  image,
  title,
  kicker,
  body,
  description,
  imageMode = "cover",
  onBack
}: {
  image: string;
  title: string;
  kicker: string;
  body: string;
  description?: string[];
  imageMode?: "cover" | "character";
  onBack: () => void;
}) {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative min-h-screen overflow-hidden">
        {imageMode === "character" ? (
          <div className="absolute inset-0 overflow-hidden bg-black">
            <img
              src={image}
              alt={title}
              className="absolute inset-0 h-full w-full object-contain object-right-bottom opacity-70"
            />
          </div>
        ) : (
          <ImageFrame src={image} alt={title} className="absolute inset-0 h-full w-full" />
        )}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/20" />

        <nav className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
          <button type="button" onClick={onBack} className="group flex items-center gap-3 font-inter text-xs uppercase tracking-widest text-white/80 transition hover:text-white">
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
            Back
          </button>
          <Link to="/" className="font-podium text-2xl font-bold uppercase tracking-wider sm:text-3xl">
            ONEPIECE
          </Link>
        </nav>

        <div className="relative z-10 flex min-h-[calc(100vh-88px)] items-end px-6 pb-16 sm:px-10 lg:px-16 lg:pb-24">
          <div className="max-w-5xl">
            <p className="animate-fade-up font-inter text-xs uppercase tracking-[0.3em] text-[#f4c542]">{kicker}</p>
            <h1 className="animate-fade-up-delay-1 mt-5 text-[clamp(4rem,10vw,9rem)] uppercase leading-[0.85] tracking-tight">
              <PodiumWords text={title} />
            </h1>
            <p className="animate-fade-up-delay-2 mt-8 max-w-2xl font-inter text-base leading-relaxed text-white/75 sm:text-lg">
              {body}
            </p>
          </div>
        </div>
      </section>

      {description && description.length > 0 ? (
        <section className="relative overflow-hidden border-t border-white/15 px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <ImageFrame src={image} alt="" className="absolute inset-0 h-full w-full opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,197,66,0.22),transparent_34%),linear-gradient(135deg,#050505_0%,#111_45%,#020202_100%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[#f4c542]/60" />

          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="lg:sticky lg:top-10 lg:self-start">
              <p className="font-inter text-xs uppercase tracking-[0.3em] text-[#f4c542]">Detailed description</p>
              <h2 className="mt-5 text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.9]">
                <PodiumWords text={title} />
              </h2>
            </div>

            <div className="space-y-7 border-l border-white/15 pl-5 sm:pl-8">
              {description.map((paragraph) => (
                <p key={paragraph} className="font-inter text-base leading-8 text-white/72 sm:text-lg sm:leading-9">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
