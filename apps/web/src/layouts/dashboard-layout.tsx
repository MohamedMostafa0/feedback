import { Outlet } from "react-router";
import { LocaleSwitcher } from "../components/locale-switcher/locale-switcher";
import { MobileMenuButton } from "../components/mobile-menu-button/mobile-menu-button";
import { Sidebar } from "../components/sidebar/sidebar";
import styles from "../components/dashboard-shell/dashboard-shell.module.css";

export function DashboardLayout() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.workspace}>
        <div className={styles.toolbar}>
          <MobileMenuButton className={styles.menuButton} />
          <LocaleSwitcher />
        </div>
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
