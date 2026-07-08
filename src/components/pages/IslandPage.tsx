import { useNavigate, useParams } from "react-router-dom";
import { islands } from "../../constants/content";
import { islandImage } from "../../utils/images";
import { slugify } from "../../utils/slugify";
import { DetailLayout } from "../layout/DetailLayout";

export function IslandPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const island = islands.find((item) => slugify(item.name) === id) ?? islands[0];
  const islandIndex = islands.findIndex((item) => item.name === island.name) + 1;
  const nearbyIslands = islands.slice(Math.max(0, islandIndex - 2), islandIndex + 1).filter((item) => item.name !== island.name);
  const nearbyText =
    nearbyIslands.length > 0
      ? `Nearby route records include ${nearbyIslands.map((item) => item.name).join(", ")}, which helps place ${island.name} inside the rhythm of the wider voyage.`
      : `${island.name} appears near the beginning of the current route file, where the world is still teaching the crew how strange the sea can become.`;

  return (
    <DetailLayout
      image={islandImage(island)}
      title={island.name}
      kicker="Grand Line Landfall"
      body={island.description}
      description={[
        `${island.name} is filed as landfall ${String(islandIndex).padStart(2, "0")} of ${islands.length} because One Piece treats places like characters. Each island has a rule, a wound, and a reason the crew cannot leave unchanged.`,
        `The best locations in the Grand Line are never only scenery. Weather, politics, food, architecture, local legends, and danger all become part of the story's machinery, pushing the Straw Hats into choices they could not make anywhere else.`,
        `${island.description} That compact idea becomes stronger when the island is viewed as a pressure chamber: a place where the crew's dreams are tested by the local order of the world.`,
        nearbyText
      ]}
      onBack={() => navigate("/")}
    />
  );
}
