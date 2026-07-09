import { useNavigate, useParams } from "react-router-dom";
import { islands } from "../../constants/content";
import { islandDetails } from "../../constants/detailedDescriptions";
import { islandImage } from "../../utils/images";
import { slugify } from "../../utils/slugify";
import { DetailLayout } from "../layout/DetailLayout";

export function IslandPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const island = islands.find((item) => slugify(item.name) === id) ?? islands[0];

  return (
    <DetailLayout
      image={islandImage(island)}
      title={island.name}
      kicker="Grand Line Landfall"
      body={island.description}
      description={islandDetails[island.name] ?? [island.description]}
      onBack={() => navigate("/")}
    />
  );
}
