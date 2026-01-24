import { $, component$, useSignal, useStyles$, type QRL } from "@builder.io/qwik";
import styles from "./Pills.css?inline";

interface Choice {
  name: string;
  value: string;
  label: string;
}
interface PillsProps {
  choices: Choice[];
  onChange$?: QRL<(selectedValues: string[]) => void>;
}

const Pills$ = component$((props: PillsProps) => {
  useStyles$(styles);
  const selectedValues = useSignal<string[]>([]);

  const handleChange$ = $((value: string, checked: boolean) => {
    if (checked) {
      if (!selectedValues.value.includes(value)) {
        selectedValues.value = [...selectedValues.value, value];
      }
    } else {
      selectedValues.value = selectedValues.value.filter((v) => v !== value);
    }
    
    if (props.onChange$) {
      props.onChange$(selectedValues.value);
    }
  });

  return (
    <fieldset class="Pills">
      {props.choices.map((choice) => (
        <label class="Pills-radio" key={choice.value}>
          <input 
            type="checkbox" 
            name={choice.name} 
            value={choice.value}
            onChange$={(e) => handleChange$(choice.value, (e.target as HTMLInputElement).checked)}
          />
          <span class="Pills-label">{choice.label}</span>
        </label>
      ))}
    </fieldset>
  );
});

export { Pills$ };

