import { createContextId } from "@builder.io/qwik";

export interface Car {
  id: string;
  name: string;
  description: string;
  rating: number;
  reviewCount: number;
  pricePerHour: number;
  distanceInMeters: number;
  durationInMinutes: number;
  isFavorite: boolean;
  bodyType: string;
  transmission: string;
  fuelType: string;
  isAvailableNow: boolean;
  brand: string;
  model: string;
  year: number;
}

export interface CarsStore {
  allCars: Car[];
  filteredCars: Car[];
  filters: {
    bodyTypes: string[];
    fuelTypes: string[];
    transmissions: string[];
    brands: string[];
    priceRange: number[];
  };
}

export const CarsContext = createContextId<CarsStore>("app.cars");
