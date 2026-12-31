import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function ReportsPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.reports.title}
      body={dict.pages.reports.body}
    />
  );
}
