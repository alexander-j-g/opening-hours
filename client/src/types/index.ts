export interface FilterState {
  powerSupply: boolean;
  waterAccess: boolean;
  internetConnectivity: boolean;
  heatingCooling: boolean;
  flooringType: boolean;
  loadingAccess: boolean;
  layout: boolean;
  privacyLevel: boolean;
  acousticProperties: boolean;
  noiseLevel: boolean;
  foodPreparation: boolean;
  publicAccess: boolean;
  assemblyWork: boolean;
  parking: boolean;
  security: boolean;
  storage: boolean;
  wasteDisposal: boolean;
}

export interface TimeSelection {
  date: string;
  startTime: string;
  endTime: string;
}

export interface BookingFormData {
  spaceId: number;
  date: string;
  startTime: string;
  endTime: string;
  numberOfPeople: number;
  description: string;
  personalMessage?: string;
  equipment?: string;
}

// Re-export Space type from schema
export type { Space } from "@shared/schema";
