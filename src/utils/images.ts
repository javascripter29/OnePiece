import type { Arc, Character, Island } from "../types";
import { arcImages, crewImages, islandImages } from "../constants/content";
import { img } from "./img";

export const arcImage = (arc: Arc) => img(arcImages[arc.id]);;
export const crewImage = (member: Character) => img(crewImages[member.id]);;
export const islandImage = (island: Island) => img(islandImages[island.name]);
;
