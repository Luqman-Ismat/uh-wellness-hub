export type ResourceCategory =
  | "Mental Health"
  | "Physical Health"
  | "Fitness"
  | "Basic Needs"
  | "Academic"
  | "Crisis";

export interface Resource {
  id: string;
  name: string;
  category: ResourceCategory;
  description: string;
  location: string;
  hours: string;
  phone: string;
  url: string;
}
