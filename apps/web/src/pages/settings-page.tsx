import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function SettingsPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.settings.title}
      body={dict.pages.settings.body}
    />
  );
}
