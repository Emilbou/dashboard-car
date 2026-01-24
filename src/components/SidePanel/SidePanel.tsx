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

  const sidePanelActiveItem = useSignal("Home");
  const sidePanelActiveIndex = useSignal(0);
  const sidePanelIsOpen = useSignal(false);
  const sidePanelIconSize = useSignal(35);

  const longestTitle = nav.map((item) => item.title.length).sort((a, b) => b - a)[0];
  const sidePanelLargestItemLength = useSignal(longestTitle);


  return (
    <>
      <div
        style={{
          "--iconSize": sidePanelIconSize.value,
          "--largestItemSize": sidePanelLargestItemLength.value,
        }}
        class={`SidePanel ${sidePanelIsOpen.value ? "open" : "closed"}`}
      >
        <nav class="SidePanel-Nav">
          <ul
            class="SidePanel-Nav_List"
            style={{
              "--numberOfItems": nav.length,
              "--activeItem": sidePanelActiveIndex.value,
            }}
          >
            {nav.map((item, index) => (
              <li
                key={index}
                class={`SidePanel-Nav_List_Item ${sidePanelActiveItem.value === item.title ? "active" : ""}`}
                onClick$={() => {
                  sidePanelActiveItem.value = item.title;
                  sidePanelActiveIndex.value = index;
                }}
              >
                <Icon name={item.icon} alt={item.title} size={sidePanelIconSize.value} />
                <span
                  class={`SidePanel-Nav_List_Item-Text ${sidePanelIsOpen.value ? "hidden" : ""}`}
                >
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
          <button onClick$={() => (sidePanelIsOpen.value = !sidePanelIsOpen.value)}>
            {sidePanelIsOpen.value ? "Fermer" : "Ouvrir"}
          </button>
        </nav>
      </div>
    </>
  );
});

export { SidePanel$ };

