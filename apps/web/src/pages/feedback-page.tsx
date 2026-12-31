import { SectionPage } from "../components/section-page/section-page";
import { useLocale } from "../providers/locale-provider";

export function FeedbackPage() {
  const { dict } = useLocale();
  return (
    <SectionPage
      title={dict.pages.feedback.title}
      body={dict.pages.feedback.body}
    />
  );
}
