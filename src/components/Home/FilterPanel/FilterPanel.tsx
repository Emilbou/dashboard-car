import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import { CheckBox$ } from "./CheckBox/CheckBox";
import { BodyType$ } from "./FilterComponents/BodyType/BodyType";
import { FuelType$ } from "./FilterComponents/FuelType/FuelType";
import { Transmission$ } from "./FilterComponents/Transmission/Transmission";
import styles from "./FilterPanel.css?inline";
import { Section$ } from "./Section/Section";

const FilterPanel$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  return (
    <div class="FilterPanel">
      <Section$ title="fjdsl">
        <div>{carsStore.filteredCars[0]?.id}</div>
        <CheckBox$ label="Test Checkbox" />


      </Section$>
      <BodyType$ />
      <FuelType$ />
      <Transmission$ />
      <Section$ title="fjdsl" />
      <Section$ title="fjdsl" />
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

