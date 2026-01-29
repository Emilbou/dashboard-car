import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "../../../../../context/CarsContext";
import { applyFilters } from "../../../../../context/filterUtils";
import { Pills$ } from "../../Pills/Pills";
import { Section$ } from "../../Section/Section";
import styles from "./Brand.css?inline";

const Brand$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  const brands = Array.from(
    new Set(carsStore.allCars.map((car) => car.brand))
  ).sort();

  const choices = brands.map((brand) => ({
    name: "brand",
    value: brand,
    label: brand,
  }));

  return (
    <Section$ title="Brand">
      <Pills$
        choices={choices}
        onChange$={(selectedValues: string[]) => {
          carsStore.filters.brands = selectedValues;
          applyFilters(carsStore);
        }}
      />
    </Section$>
  );
});

export { Brand$ };

