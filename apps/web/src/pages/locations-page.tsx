import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function LocationsPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.locations.title}
      body={dict.pages.locations.body}
    />
  );
}
