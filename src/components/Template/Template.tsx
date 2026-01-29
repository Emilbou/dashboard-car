import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./Template.css?inline";

const Template$ = component$(() => {
  useStyles$(styles);

  return <></>;
});

export { Template$ };
