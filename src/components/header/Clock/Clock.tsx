import { component$, useSignal, useStyles$, useTask$ } from "@builder.io/qwik";
import styles from "./Clock.css?inline";

const Clock$ = component$(() => {
  useStyles$(styles);

  const date = useSignal(new Date());

  useTask$(() => {
    const interval = setInterval(() => {
      date.value = new Date();
    }, 60_000);
    return () => clearInterval(interval);
  });

  return (
    <div class="Header-Clock_Container">
      <div class="Header-Clock_Clock">
        {date.value.getHours()}:{date.value.getMinutes()}
      </div>
      <div class="Header-Clock_Display"></div>
    </div>
  );
});

export { Clock$ };

