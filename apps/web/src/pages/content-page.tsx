import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function ContentPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.content.title}
      body={dict.pages.content.body}
    />
  );
}
