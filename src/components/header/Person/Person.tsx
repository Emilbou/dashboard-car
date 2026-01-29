import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./Person.css?inline";

const Person$ = component$(() => {
  useStyles$(styles);

  return (
    <div class="Header-Person_Container">
      <img src="https://picsum.photos/200/200" alt="" />
    </div>
  );
});

export { Person$ };

