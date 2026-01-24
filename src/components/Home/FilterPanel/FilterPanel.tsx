import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import styles from "./FilterPanel.css?inline";

const FilterPanel$ = component$(() => {
  useStyles$(styles);

  const cars = useContext(CarsContext);

  return (
    <div class="FilterPanel">
      <button
        onClick$={() => {
          cars[0].id = "new-id-for-test";
        }}
      >
        change id for test
      </button>
    </div>
  );
});

export { FilterPanel$ };
