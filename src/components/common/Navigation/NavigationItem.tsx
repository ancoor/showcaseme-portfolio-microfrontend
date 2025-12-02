import type { NavigationItem } from "../../../types";

interface NavigationItemProps {
  item: NavigationItem;
  isActive: boolean;
  onClick: () => void;
}

const NavigationItemComponent = ({
  item,
  isActive,
  onClick,
}: NavigationItemProps) => {
  const Icon = item.icon;

  return (
    <button
      onClick={onClick}
      className="relative group p-3 rounded-lg transition-all duration-300"
      style={{
        color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
        backgroundColor: isActive ? "var(--bg-secondary)" : "transparent",
        boxShadow: isActive ? "0 0 15px var(--accent-glow)" : "none",
      }}
    >
      <Icon size={24} />

      {/* Tooltip */}
      <span
        className="absolute left-full ml-4 px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none hidden md:block"
        style={{
          backgroundColor: "var(--bg-secondary)",
          color: "var(--text-primary)",
          border: "1px solid var(--border-primary)",
        }}
      >
        {item.label}
      </span>

      {/* Active Indicator */}
      {isActive && (
        <div
          className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r hidden md:block"
          style={{ backgroundColor: "var(--text-primary)" }}
        />
      )}
    </button>
  );
};

export default NavigationItemComponent;
