import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import { CheckBox$ } from "./CheckBox/CheckBox";
import styles from "./FilterPanel.css?inline";
import { Section$ } from "./Section/Section";

const FilterPanel$ = component$(() => {
  useStyles$(styles);

  const cars = useContext(CarsContext);

  return (
    <div class="FilterPanel">
        <Section$ title="fjdsl">
          <div>{cars[0].id}</div>
          <CheckBox$ label="Test Checkbox"/>
        </Section$>
        <Section$ title="fjdsl"/>
        <Section$ title="fjdsl"/>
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

