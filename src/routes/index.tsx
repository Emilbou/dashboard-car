import { component$, useContext } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { FilterPanel$ } from "~/components/Home/FilterPanel/FilterPanel";
import { CarsContext } from "~/context/CarsContext";

export default component$(() => {
  const carsStore = useContext(CarsContext);

  return (
    <>
      <FilterPanel$ />
      <pre>{JSON.stringify(carsStore.filteredCars, null, 2)}</pre>
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
