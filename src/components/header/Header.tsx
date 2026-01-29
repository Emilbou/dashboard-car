import { component$, useStyles$ } from "@builder.io/qwik";
import { Clock$ } from "./Clock/Clock";
import styles from "./Header.css?inline";
import { Localisation$ } from "./Localisation/Localisation";
import { Person$ } from "./Person/Person";

const Header$ = component$(() => {
  useStyles$(styles);

  return (
    <header class="header">
      <div class="Header_Container-Left">
        <div class="Header_Logo-Container">
          <div class="Header_Logo_Image"></div>
          <span class="Header_Logo_Text">
            Car <br /> Dashboard
          </span>
        </div>
        <Clock$ />
        <Localisation$ />
      </div>
      <Person$ />
    </header>
  );
});

export { Header$ };

