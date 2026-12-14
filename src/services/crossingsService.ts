import { getData } from "./api";
import type {
  Crossing,
  CrossingTip,
} from "../types/crossing";

export function getCrossings() {
  return getData<Crossing[]>("crossings");
}

export function getCrossingTips() {
  return getData<CrossingTip[]>("crossingTips");
}