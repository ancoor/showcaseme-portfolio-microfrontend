import type { NavigationItem, SectionId } from "../../../types";
import NavigationItemComponent from "./NavigationItem";

interface NavigationProps {
  items: NavigationItem[];
  activeSection: SectionId;
  onSectionChange: (sectionId: SectionId) => void;
}

const Navigation = ({
  items,
  activeSection,
  onSectionChange,
}: NavigationProps) => {
  return (
    <nav
      className="fixed z-50 bottom-0 left-0 w-full md:w-24 md:h-full md:top-0 backdrop-blur-md border-t md:border-t-0 md:border-r flex md:flex-col justify-around md:justify-center items-center p-2 md:gap-8 transition-colors duration-500"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--border-primary)",
      }}
    >
      {items.map((item) => (
        <NavigationItemComponent
          key={item.id}
          item={item}
          isActive={activeSection === item.id}
          onClick={() => onSectionChange(item.id as SectionId)}
        />
      ))}
    </nav>
  );
};

export default Navigation;
