import type { CarsStore } from "./CarsContext";

export const applyFilters = (carsStore: CarsStore) => {
  let filtered = carsStore.allCars;

  if (carsStore.filters.bodyTypes.length > 0) {
    filtered = filtered.filter((car) =>
      carsStore.filters.bodyTypes.includes(car.bodyType)
    );
  }

  if (carsStore.filters.fuelTypes.length > 0) {
    filtered = filtered.filter((car) =>
      carsStore.filters.fuelTypes.includes(car.fuelType)
    );
  }

  if (carsStore.filters.transmissions.length > 0) {
    filtered = filtered.filter((car) =>
      carsStore.filters.transmissions.includes(car.transmission)
    );
  }

  if (carsStore.filters.brands.length > 0) {
    filtered = filtered.filter((car) =>
      carsStore.filters.brands.includes(car.brand)
    );
  }

  carsStore.filteredCars = filtered;
};
