import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./Localisation.css?inline";

const Localisation$ = component$(() => {
  useStyles$(styles);

  return <div class="Header-Localisation_Container"></div>;
});

export { Localisation$ };
