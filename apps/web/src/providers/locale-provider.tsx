import { createContext, useContext, type ReactNode } from "react";
import type { Dictionary } from "../lib/dictionary";
import { getDirection, type Locale } from "../lib/locales";

type LocaleContextValue = {
  locale: Locale;
  dict: Dictionary;
  direction: "rtl" | "ltr";
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
};

export function LocaleProvider({
  locale,
  dict,
  children,
}: LocaleProviderProps) {
  return (
    <LocaleContext.Provider
      value={{ locale, dict, direction: getDirection(locale) }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const value = useContext(LocaleContext);

  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }

  return value;
}
