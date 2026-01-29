import { component$, useStyles$, type QRL } from "@builder.io/qwik";
import styles from "./CheckBox.css?inline";

interface CheckBoxProps {
  label: string;
  checked?: boolean;
  onChange$?: QRL<(checked: boolean) => void>;
}

const CheckBox$ = component$((props: CheckBoxProps) => {
  useStyles$(styles);

  return (
    <label class="CheckBox">
      <input
        type="checkbox"
        checked={props.checked}
        onChange$={(event) => {
          if (props.onChange$ && event.target instanceof HTMLInputElement)
            props.onChange$(event.target.checked);
        }}
      />
      <span class="CheckBox-Label">{props.label}</span>
    </label>
  );
});

export { CheckBox$ };

