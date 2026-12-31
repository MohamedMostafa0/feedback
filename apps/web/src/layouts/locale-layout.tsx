import { useEffect } from "react";
import { Navigate, Outlet, useParams } from "react-router";
import { getDictionary } from "../lib/i18n";
import { defaultLocale, getDirection, isLocale } from "../lib/locales";
import { LocaleProvider } from "../providers/locale-provider";

export function LocaleLayout() {
  const { locale = "" } = useParams();

  useEffect(() => {
    if (!isLocale(locale)) {
      return;
    }

    document.documentElement.lang = locale;
    document.documentElement.dir = getDirection(locale);
  }, [locale]);

  if (!isLocale(locale)) {
    return <Navigate to={`/${defaultLocale}`} replace />;
  }

  return (
    <LocaleProvider locale={locale} dict={getDictionary(locale)}>
      <Outlet />
    </LocaleProvider>
  );
}
