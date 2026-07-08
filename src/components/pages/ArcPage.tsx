import { useNavigate, useParams } from "react-router-dom";
import { arcs } from "../../constants/content";
import { arcImage } from "../../utils/images";
import { DetailLayout } from "../layout/DetailLayout";

export function ArcPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const arc = arcs.find((item) => item.id === id) ?? arcs[0];
  const relatedArcs = arcs.filter((item) => item.saga === arc.saga && item.id !== arc.id).slice(0, 3);
  const relatedText =
    relatedArcs.length > 0
      ? `Around it, the ${arc.saga} saga also carries ${relatedArcs.map((item) => item.title).join(", ")}, so this chapter feels like one part of a wider current rather than an isolated stop.`
      : `Inside this archive, ${arc.title} stands as the clearest visible marker for the ${arc.saga} saga.`;

  return (
    <DetailLayout
      image={arcImage(arc)}
      title={arc.title}
      kicker={`${arc.saga} / ${arc.episodes}`}
      body={arc.description}
      description={[
        arc.summary,
        `${arc.title} sits in the ${arc.saga} saga and covers ${arc.episodes}. It works because the conflict is not only about winning a fight; it is about what the crew learns to protect, what they refuse to abandon, and how far Luffy's idea of freedom can bend the world around him.`,
        `The arc's strongest moments come from contrast: comedy against danger, impossible confidence against real loss, and bright adventure against systems that are much older than the crew. That tension is what makes the story feel large without losing the emotional thread.`,
        relatedText
      ]}
      onBack={() => navigate("/")}
    />
  );
}
