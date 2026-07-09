import { useNavigate, useParams } from "react-router-dom";
import { crew } from "../../constants/content";
import { characterDetails } from "../../constants/detailedDescriptions";
import { crewImage } from "../../utils/images";
import { DetailLayout } from "../layout/DetailLayout";

export function CharacterPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = crew.find((item) => item.id === id) ?? crew[0];
  const crewIndex = crew.findIndex((item) => item.id === member.id) + 1;

  return (
    <DetailLayout
      image={crewImage(member)}
      title={member.name}
      kicker={member.role}
      body={member.description}
      description={characterDetails[member.id] ?? [member.line, member.description]}
      imageMode="character"
      onBack={() => navigate("/")}
    />
  );
}
