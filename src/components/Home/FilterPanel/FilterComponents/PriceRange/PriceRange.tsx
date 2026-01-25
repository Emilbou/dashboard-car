import {
  component$,
  useContext,
  useSignal,
  useStyles$,
} from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import { applyFilters } from "~/context/filterUtils";
import { Section$ } from "../../Section/Section";
import styles from "./PriceRange.css?inline";

const PriceRange$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  const priceRange = Array.from(
    new Set(
      carsStore.allCars.map((car) => car.pricePerHour).sort((a, b) => a - b),
    ),
  );

  const firstInput = useSignal<number>(priceRange[0]);
  const secondInput = useSignal<number>(priceRange[priceRange.length - 1]);

  return (
    <Section$ title="Price Range">
      <input
        type="range"
        value={priceRange[0]}
        min={priceRange[0]}
        max={priceRange[priceRange.length - 1]}
        step={0.01}
        onInput$={(event) => {
          const input = event.target as HTMLInputElement;
          firstInput.value = parseFloat(input.value);
          carsStore.filters.priceRange = [firstInput.value, secondInput.value];
          applyFilters(carsStore);
        }}
      />
      <span>{firstInput.value}</span>

      <input
        type="range"
        value={priceRange[priceRange.length - 1]}
        min={priceRange[0]}
        max={priceRange[priceRange.length - 1]}
        step={0.01}
        onInput$={(event) => {
          const input = event.target as HTMLInputElement;
          secondInput.value = parseFloat(input.value);
          carsStore.filters.priceRange = [firstInput.value, secondInput.value];
          applyFilters(carsStore);
        }}
      />
      <span>{secondInput.value}</span>
    </Section$>
  );
});

export { PriceRange$ };

