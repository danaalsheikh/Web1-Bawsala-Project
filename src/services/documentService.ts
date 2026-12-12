import { getData, patchData } from "./api";
import type {
  TravelDocument,
  ChecklistItem,
} from "../types/document";

export function getDocuments() {
  return getData<TravelDocument[]>("documents");
}

export function getChecklist() {
  return getData<ChecklistItem[]>("documentChecklist");
}

export function updateChecklistItem(
  id: string,
  completed: boolean
) {
  return patchData<ChecklistItem>(
    `documentChecklist/${id}`,
    { completed }
  );
}