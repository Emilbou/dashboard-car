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
        <div
          class="Header-Clock_HourHand"
          style={{
            transform: `rotate(${(date.value.getHours() % 12) * 30}deg)`,
          }}
        ></div>
        <div
          class="Header-Clock_MinuteHand"
          style={{ transform: `rotate(${date.value.getMinutes() * 6}deg)` }}
        ></div>
      </div>
      <div class="Header-Clock_Display">
        {date.value.getHours() % 12 || 12}:{date.value.getMinutes().toString().padStart(2, "0")} {date.value.getHours() >= 12 ? 'PM' : 'AM'} ({Intl.DateTimeFormat().resolvedOptions().timeZone})
      </div>
    </div>
  );
});

export { Clock$ };

