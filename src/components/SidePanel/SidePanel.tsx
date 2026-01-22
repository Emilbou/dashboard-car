import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { Icon, type IconName } from "../Icon/Icon";
import styles from "./SidePanel.css?inline";

const SidePanel$ = component$(() => {
  useStyles$(styles);

  const nav: Array<{ title: string; icon: IconName }> = [
    {
      title: "Home",
      icon: "home",
    },
    {
      title: "Vehicles",
      icon: "car",
    },
    {
      title: "Notes",
      icon: "article",
    },
    {
      title: "Favourites",
      icon: "favorite",
    },
    {
      title: "Recents",
      icon: "history",
    },
  ];

  const activeItem = useSignal("Home");
  const activeIndex = useSignal(0);

  return (
    <div class="SidePanel">
      <nav class="SidePanel-Nav">
        <ul
          class="SidePanel-Nav_List"
          style={{ "--numberOfItems": nav.length, "--activeItem": activeIndex.value }}
        >
          {nav.map((item, index) => (
            <li
              key={index}
              class={`SidePanel-Nav_List_Item ${activeItem.value === item.title ? "active" : ""}`}
              onClick$={() => {
                activeItem.value = item.title;
                activeIndex.value = index;
              }}
            >
              <Icon name={item.icon} alt={item.title} size={35} />
              <span class="SidePanel-Nav_List_Item-Text">{item.title}</span>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
});

export { SidePanel$ };

