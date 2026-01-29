import { component$, Slot, useStyles$ } from "@builder.io/qwik";
import { Icon } from "../../../Icon/Icon";
import styles from "./Section.css?inline";

interface SectionProps {
  title: string;
}

const Section$ = component$<SectionProps>(({ title }) => {
  useStyles$(styles);

  return (
    <details class="Section">
      <summary class="Section-Summary">
        <span>{title}</span>
        <Icon name="chevron" class="Section-Summary_Icon"></Icon>
      </summary>
      <div class="Section-Content">
        <Slot />
      </div>
    </details>
  );
});

export { Section$ };

