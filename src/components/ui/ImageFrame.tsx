export function ImageFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-neutral-950 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover opacity-85 transition duration-500 hover:scale-105 hover:opacity-100" />
    </div>
  );
}

