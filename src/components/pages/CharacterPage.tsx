import { useNavigate, useParams } from "react-router-dom";
import { crew } from "../../constants/content";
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
      description={[
        member.line,
        `${member.name} is recorded as the crew's ${member.role.toLowerCase()}, but that title only explains the job. What matters more is the promise behind it: each Straw Hat carries a private dream that keeps the ship moving even when the route turns brutal.`,
        `The crew works because nobody is asked to become smaller. ${member.name} brings a specific kind of pressure to the story, giving the voyage another skill, another wound, and another reason to trust the people standing beside the mast.`,
        `In the current archive, ${member.name} is file ${String(crewIndex).padStart(2, "0")} of ${crew.length}. The numbering is simple, but the role is not: every member changes the emotional shape of the crew the moment they step aboard.`
      ]}
      imageMode="character"
      onBack={() => navigate("/")}
    />
  );
}
