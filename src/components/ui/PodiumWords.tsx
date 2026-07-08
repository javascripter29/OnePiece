export function PodiumWords({ text }: { text: string }) {
  return (
    <span className="font-podium inline-flex flex-wrap gap-x-[0.18em] gap-y-1" aria-label={text}>
      {text.split(/[\s-]+/).map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          {word}
        </span>
      ))}
    </span>
  );
}

