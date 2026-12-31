import { NavLink } from "react-router";
import { LocaleSwitcher } from "../locale-switcher/locale-switcher";
import { useLocale } from "../../providers/locale-provider";
import { useUiStore } from "../../stores/ui-store";
import styles from "./sidebar.module.css";

export function Sidebar() {
  const { locale, dict } = useLocale();
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const closeSidebar = useUiStore((state) => state.closeSidebar);
  const items = [
    { href: `/${locale}`, label: dict.nav.overview },
    { href: `/${locale}/locations`, label: dict.nav.locations },
    { href: `/${locale}/devices`, label: dict.nav.devices },
    { href: `/${locale}/feedback`, label: dict.nav.feedback },
    { href: `/${locale}/content`, label: dict.nav.content },
    { href: `/${locale}/reports`, label: dict.nav.reports },
    { href: `/${locale}/settings`, label: dict.nav.settings },
  ];

  return (
    <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
      <div className={styles.header}>
        <p className={styles.brand}>{dict.brand}</p>
        <LocaleSwitcher className={styles.locale} />
      </div>
      <nav>
        <ul className={styles.navList}>
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                to={item.href}
                end={item.href === `/${locale}`}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  isActive ? styles.active : undefined
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
