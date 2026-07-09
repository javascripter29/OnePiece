import { useNavigate, useParams } from "react-router-dom";
import { arcs } from "../../constants/content";
import { arcDetails } from "../../constants/detailedDescriptions";
import { arcImage } from "../../utils/images";
import { DetailLayout } from "../layout/DetailLayout";

export function ArcPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const arc = arcs.find((item) => item.id === id) ?? arcs[0];

  return (
    <DetailLayout
      image={arcImage(arc)}
      title={arc.title}
      kicker={`${arc.saga} / ${arc.episodes}`}
      body={arc.description}
      description={arcDetails[arc.id] ?? [arc.summary, arc.description]}
      onBack={() => navigate("/")}
    />
  );
}
