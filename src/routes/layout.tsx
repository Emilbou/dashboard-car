import {
  component$,
  Slot,
  useContextProvider,
  useStore,
  useStyles$,
} from "@builder.io/qwik";
import { Header$ } from "~/components/Header/Header";
import { SidePanel$ } from "~/components/SidePanel/SidePanel";
import { CarsContext, type CarsStore } from "~/context/CarsContext";
import { data } from "~/Data/Data";

import styles from "./layout.css?inline";

export default component$(() => {
  useStyles$(styles);

  const carsStore = useStore<CarsStore>({
    allCars: data,
    filteredCars: data,
    filters: {
      bodyTypes: [],
      fuelTypes: [],
      transmissions: [],
      brands: [],
      priceRange: [],
    },
  });
  useContextProvider(CarsContext, carsStore);

  return (
    <main class="App-Container">
      <Header$ />
      <div class="App-Content">
        <SidePanel$ />
        <Slot />
      </div>
    </main>
  );
});
