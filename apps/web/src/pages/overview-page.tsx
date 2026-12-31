import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function OverviewPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.overview.title}
      body={dict.pages.overview.body}
    />
  );
}
