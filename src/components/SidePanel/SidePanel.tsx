import { component$, useStyles$ } from "@builder.io/qwik";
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

  return (
    <div class="SidePanel">
      <nav class="SidePanel-Nav">
        <ul class="SidePanel-Nav_List">
          {nav.map((item, index) => (
            <li key={index} class="SidePanel-Nav_List_Item">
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

