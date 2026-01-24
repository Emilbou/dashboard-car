import { component$, useContext, useStyles$ } from "@builder.io/qwik";
import { CarsContext } from "~/context/CarsContext";
import { CheckBox$ } from "./CheckBox/CheckBox";
import { BodyType$ } from "./FilterComponents/BodyType/BodyType";
import { FuelType$ } from "./FilterComponents/FuelType/FuelType";
import styles from "./FilterPanel.css?inline";
import { Pills$ } from "./Pills/Pills";
import { Section$ } from "./Section/Section";

const FilterPanel$ = component$(() => {
  useStyles$(styles);

  const carsStore = useContext(CarsContext);

  return (
    <div class="FilterPanel">
      <Section$ title="fjdsl">
        <div>{carsStore.filteredCars[0]?.id}</div>
        <CheckBox$ label="Test Checkbox" />

<Pills$ choices={[
  {
    label: 'a',
    name: "test",
    value: 'a'
  },
  {
    label: 'b',
    name: "test",
    value: 'b'
  },
  {
    label: 'c',
    name: "test",
    value: 'c'
  },
  {
    label: 'd',
    name: "test",
    value: 'd'
  },
  {
    label: 'e',
    name: "test",
    value: 'e'
  },
  {
    label: 'f',
    name: "test",
    value: 'f'
  },
  {
    label: 'g',
    name: "test",
    value: 'g'
  },
  {
    label: 'h',
    name: "test",
    value: 'h'
  },
  {
    label: 'i',
    name: "test",
    value: 'i'
  },
  {
    label: 'j',
    name: "test",
    value: 'j'
  },
  {
    label: 'k',
    name: "test",
    value: 'k'
  },

]}/>
      </Section$>
      <BodyType$ />
      <FuelType$ />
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

