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

  const prices = carsStore.allCars.map((car) => car.pricePerHour);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  const bucketSize = 7;
  const bucketFrequency: Record<number, number> = {};

  carsStore.allCars.forEach((car) => {
    const bucket = Math.floor(car.pricePerHour / bucketSize) * bucketSize;
    bucketFrequency[bucket] = (bucketFrequency[bucket] || 0) + 1;
  });

  const minBucket = Math.floor(min / bucketSize) * bucketSize;
  const maxBucket = Math.floor(max / bucketSize) * bucketSize;
  const buckets: number[] = [];
  for (let b = minBucket; b <= maxBucket; b += bucketSize) {
    buckets.push(b);
  }

  const maxFrequency = Math.max(...Object.values(bucketFrequency));

  const minValue = useSignal<number>(min);
  const maxValue = useSignal<number>(max);

  return (
    <Section$ title="Price Range">
      <div
        class="PriceRange"
        style={{
          "--min-value": minValue.value,
          "--max-value": maxValue.value,
          "--min": min,
          "--max": max,
          "--max-frequency": maxFrequency,
        }}
      >
        <div class="PriceRange-track">
          {buckets.map((bucket) => {
            const frequency = bucketFrequency[bucket] || 0;
            const bucketEnd = bucket + bucketSize;
            const isInRange = bucketEnd > minValue.value && bucket < maxValue.value;
            return (
              <div
                key={bucket}
                class={`PriceRange-tick ${isInRange ? "in-range" : ""}`}
                style={{ "--frequency": frequency }}
              />
            );
          })}
        </div>
        <section class="PriceRange-sliders">
          <input
            type="range"
            value={minValue.value}
            min={min}
            max={max}
            step={0.01}
            onInput$={(event) => {
              const input = event.target as HTMLInputElement;
              const value = parseFloat(input.value);
              minValue.value = value;
              carsStore.filters.priceRange = [minValue.value, maxValue.value];
              applyFilters(carsStore);
            }}
          />
          <input
            type="range"
            value={maxValue.value}
            min={min}
            max={max}
            step={0.01}
            onInput$={(event) => {
              const input = event.target as HTMLInputElement;
              const value = parseFloat(input.value);
              maxValue.value = value;
              carsStore.filters.priceRange = [minValue.value, maxValue.value];
              applyFilters(carsStore);
            }}
          />
        </section>
      </div>
      <div class="PriceRange-values">
        <span>{minValue.value.toFixed(2)}€</span>
        <span>{maxValue.value.toFixed(2)}€</span>
      </div>
    </Section$>
  );
});

export { PriceRange$ };

