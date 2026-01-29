import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "../../../../../context/CarsContext";
import { applyFilters } from "../../../../../context/filterUtils";
import { Pills$ } from "../../Pills/Pills";
import { Section$ } from "../../Section/Section";
import styles from "./Transmission.css?inline";

const Transmission$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  const transmissions = Array.from(
    new Set(carsStore.allCars.map((car) => car.transmission))
  );

  const choices = transmissions.map((transmission) => ({
    name: "transmission",
    value: transmission,
    label: transmission,
  }));

  return (
    <Section$ title="Transmission">
      <Pills$
        choices={choices}
        onChange$={(selectedValues: string[]) => {
          carsStore.filters.transmissions = selectedValues;
          applyFilters(carsStore);
        }}
      />
    </Section$>
  );
});

export { Transmission$ };

