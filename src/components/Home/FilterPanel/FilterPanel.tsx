import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import { BodyType$ } from "./FilterComponents/BodyType/BodyType";
import { Brand$ } from "./FilterComponents/Brand/Brand";
import { FuelType$ } from "./FilterComponents/FuelType/FuelType";
import { Transmission$ } from "./FilterComponents/Transmission/Transmission";
import styles from "./FilterPanel.css?inline";

const FilterPanel$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  return (
    <div class="FilterPanel">
      <BodyType$ />
      <FuelType$ />
      <Transmission$ />
      <Brand$ />

      <button
        onClick$={() => {
          carsStore.filteredCars = carsStore.allCars;
          carsStore.filters.bodyTypes = [];
          carsStore.filters.fuelTypes = [];
        }}
      >
        Réinitialiser les filtres
      </button>
    </div>
  );
});

export { FilterPanel$ };
