import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "../../../../../context/CarsContext";
import { CheckBox$ } from "../../CheckBox/CheckBox";
import { Section$ } from "../../Section/Section";

import styles from "./BodyType.css?inline";

const BodyType$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  return (
    <Section$ title="Body Type">
      <div class="BodyType">
        {Array.from(new Set(carsStore.allCars.map((car) => car.bodyType))).map(
          (bodyType: string, index) => (
            <CheckBox$
              label={bodyType}
              key={index}
              onChange$={(checked: boolean) => {
                if (checked) {
                  if (!carsStore.filters.bodyTypes.includes(bodyType)) {
                    carsStore.filters.bodyTypes.push(bodyType);
                  }
                } else {
                  carsStore.filters.bodyTypes =
                    carsStore.filters.bodyTypes.filter(
                      (type) => type !== bodyType,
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

export { BodyType$ };

