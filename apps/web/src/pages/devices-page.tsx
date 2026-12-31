import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function DevicesPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.devices.title}
      body={dict.pages.devices.body}
    />
  );
}
