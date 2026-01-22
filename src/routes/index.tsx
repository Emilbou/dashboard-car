import { component$, useStyles$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Header$ } from "~/components/header/Header";
import { SidePanel$ } from "~/components/SidePanel/SidePanel";
import styles from "./index.css?inline";

export default component$(() => {
  useStyles$(styles);

  return (
    <main class="App-Container">
      <Header$ />
      <div class="App-Content">

      <SidePanel$ />
      </div>
    </main>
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
