import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./Pills.css?inline";

interface Choice {
  name: string;
  value: string;
  label: string;
}
interface PillsProps {
  choices: Choice[];
}

const Pills$ = component$((props: PillsProps) => {
  useStyles$(styles);

  return (
    <fieldset class="Pills">
      {props.choices.map((choice) => (
        <label class="Pills-radio" key={choice.value}>
          <input type="checkbox" name={choice.name} value={choice.value} />
          <span class="Pills-label">{choice.label}</span>
        </label>
      ))}
    </fieldset>
  );
});

export { Pills$ };

