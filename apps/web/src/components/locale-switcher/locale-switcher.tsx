import { Link, useLocation } from "react-router";
import { useLocale } from "../../providers/locale-provider";
import styles from "./locale-switcher.module.css";

export function LocaleSwitcher() {
  const { locale, dict } = useLocale();
  const location = useLocation();
  const nextLocale = locale === "ar" ? "en" : "ar";
  const href = location.pathname.replace(`/${locale}`, `/${nextLocale}`);

  return (
    <Link className={styles.switcher} to={href}>
      {dict.language}
    </Link>
  );
}
