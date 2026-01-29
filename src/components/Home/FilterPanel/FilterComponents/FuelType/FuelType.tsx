import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "../../../../../context/CarsContext";
import { applyFilters } from "../../../../../context/filterUtils";
import { CheckBox$ } from "../../CheckBox/CheckBox";
import { Section$ } from "../../Section/Section";

import styles from "./FuelType.css?inline";

const FuelType$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  return (
    <Section$ title="Fuel Type">
      <div class="FuelType">
        {Array.from(new Set(carsStore.allCars.map((car) => car.fuelType))).map(
          (fuelType: string, index) => (
            <CheckBox$
              label={fuelType}
              key={index}
              onChange$={(checked: boolean) => {
                if (checked) {
                  if (!carsStore.filters.fuelTypes.includes(fuelType)) {
                    carsStore.filters.fuelTypes.push(fuelType);
                  }
                } else {
                  carsStore.filters.fuelTypes =
                    carsStore.filters.fuelTypes.filter(
                      (type) => type !== fuelType,
                    );
                }
                
                applyFilters(carsStore);
              }}
            />
          ),
        )}
      </div>
    </Section$>
  );
});

export { FuelType$ };

