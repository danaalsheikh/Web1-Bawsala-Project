export type DocumentStatus =
  | "required"
  | "recommended"
  | "conditional";

export interface TravelDocument {
  id: string;
  title: string;
  description: string;
  status: DocumentStatus;
  icon: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}