import { useLocale } from "../../providers/locale-provider";
import { useUiStore } from "../../stores/ui-store";

type MobileMenuButtonProps = {
  className?: string;
};

export function MobileMenuButton({ className }: MobileMenuButtonProps) {
  const { dict } = useLocale();
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);

  return (
    <button type="button" className={className} onClick={toggleSidebar}>
      {dict.menu}
    </button>
  );
}
