import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "../../../../../context/CarsContext";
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

                let filtered = carsStore.allCars;
                
                if (carsStore.filters.bodyTypes.length > 0) {
                  filtered = filtered.filter((car) =>
                    carsStore.filters.bodyTypes.includes(car.bodyType),
                  );
                }
                
                if (carsStore.filters.fuelTypes.length > 0) {
                  filtered = filtered.filter((car) =>
                    carsStore.filters.fuelTypes.includes(car.fuelType),
                  );
                }
                
                carsStore.filteredCars = filtered;
              }}
            />
          ),
        )}
      </div>
    </Section$>
  );
});

export { FuelType$ };

