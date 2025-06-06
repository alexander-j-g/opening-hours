export interface FilterState {
  features: {
    powerSupply: string | null;
    waterAccess: string | null;
    bathroom: string | null;
    internetConnectivity: string | null;
    heatingCooling: string | null;
    flooringType: string | null;
    loadingAccess: string | null;
    layout: string | null;
    privacyLevel: string | null;
    acousticProperties: string | null;
    parking: string | null;
    security: string | null;
    storage: string | null;
    wasteDisposal: string | null;
  };
  permissions: {
    noiseLevel: string | null;
    foodPreparation: string | null;
    publicAccess: string | null;
    assemblyWork: string | null;
  };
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
