import { component$ } from "@builder.io/qwik";

export const ICONS = {
  home: "/icons/home_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  car: "/icons/directions_car_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  article: "/icons/article_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  favorite: "/icons/favorite_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  history: "/icons/history_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  arrow: "/icons/arrow_forward_ios_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  close: "/icons/close_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
  chevron: "/icons/chevron_forward_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg",
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  alt?: string;
  class?: string;
  size?: number;
}

export const Icon = component$<IconProps>(
  ({ name, alt, class: className, size = 24 }) => {
    return (
      <div
        class="Icon-Container"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={ICONS[name]}
          alt={alt || name}
          class={className}
          width={size}
          height={size}
        />
      </div>
    );
  },
);
