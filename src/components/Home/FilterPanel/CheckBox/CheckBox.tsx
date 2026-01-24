import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./CheckBox.css?inline";

interface CheckBoxProps {
  label: string;
}

const CheckBox$ = component$((props: CheckBoxProps) => {
  useStyles$(styles);

  return (
    <label class="CheckBox">
      <input type="checkbox"/>
      <span class="CheckBox-Label">{props.label}</span>
    </label>
  );
});

export { CheckBox$ };

