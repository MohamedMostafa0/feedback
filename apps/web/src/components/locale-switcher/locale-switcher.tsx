import { Link, useLocation } from "react-router";
import { useLocale } from "../../providers/locale-provider";
import styles from "./locale-switcher.module.css";

type LocaleSwitcherProps = {
  className?: string;
};

export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const { locale, dict } = useLocale();
  const location = useLocation();
  const nextLocale = locale === "ar" ? "en" : "ar";
  const href = location.pathname.replace(`/${locale}`, `/${nextLocale}`);

  return (
    <Link
      className={`${styles.switcher} ${className ?? ""}`}
      to={href}
      aria-label={dict.changeLanguage}
      title={dict.language}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18" />
        <path d="M12 3a14 14 0 0 0 0 18" />
      </svg>
    </Link>
  );
}
