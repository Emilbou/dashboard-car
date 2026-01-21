import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./Header.css?inline";

const Header$ = component$(() => {
  useStyles$(styles);

  return (
    <header class="header">
      <h1>Dashboard Car</h1>
    </header>
  );
});

export { Header$ };
