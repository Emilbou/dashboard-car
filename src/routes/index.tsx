import { component$, useContext } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { FilterPanel$ } from "~/components/Home/FilterPanel/FilterPanel";
import { CarsContext } from "~/context/CarsContext";

export default component$(() => {
  const cars = useContext(CarsContext);

  return (
    <>
      <FilterPanel$ />
      <pre>{JSON.stringify(cars[0].id, null, 2)}</pre>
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
