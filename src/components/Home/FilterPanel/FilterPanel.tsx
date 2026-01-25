import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import { BodyType$ } from "./FilterComponents/BodyType/BodyType";
import { Brand$ } from "./FilterComponents/Brand/Brand";
import { FuelType$ } from "./FilterComponents/FuelType/FuelType";
import { PriceRange$ } from "./FilterComponents/PriceRange/PriceRange";
import { Transmission$ } from "./FilterComponents/Transmission/Transmission";
import styles from "./FilterPanel.css?inline";

const FilterPanel$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  return (
    <form
      class="FilterPanel"
      onReset$={() => {
        Object.keys(carsStore.filters).forEach((key) => {
          carsStore.filters[key as keyof typeof carsStore.filters] = [];
        });
        carsStore.filteredCars = carsStore.allCars;
      }}
    >
      <BodyType$ />
      <PriceRange$ />
      <FuelType$ />
      <Transmission$ />
      <Brand$ />

      <button type="reset">Réinitialiser les filtres</button>
    </form>
  );
});

export { FilterPanel$ };

