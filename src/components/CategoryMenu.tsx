import { cn } from "@/lib/utils";
import React from "react";

interface Category {
  id: string;
  name: string;
}

interface CategoryMenuProps {
  categories?: Category[]; // kept for compatibility but ignored in UI
  activeCategory?: string;
  onCategoryClick: (categoryId: string) => void;
}

const CategoryMenu: React.FC<CategoryMenuProps> = ({
  activeCategory,
  onCategoryClick,
}) => {
  const handleKey = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCategoryClick(id);
    }
  };

  return (
    <nav className="sticky top-24">
      <div className="flex flex-col gap-6">
        {/* Curtains */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={activeCategory === "curtains"}
          onClick={() => onCategoryClick("curtains")}
          onKeyDown={(e) => handleKey(e, "curtains")}
          className={cn(
            "cursor-pointer select-none",
            "px-2 py-1",
            "transition-colors duration-200",
            activeCategory === "curtains"
              ? "text-foreground font-semibold"
              : "text-muted-foreground"
          )}
        >
          <span className="block font-serif text-2xl md:text-3xl">Curtains</span>
          <span className="block text-sm text-muted-foreground mt-1">View all curtain ranges</span>
        </div>

        {/* Spacer / visual divider */}
        <div className="h-px bg-border/30 my-2" />

        {/* Blinds */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={activeCategory === "blinds"}
          onClick={() => onCategoryClick("blinds")}
          onKeyDown={(e) => handleKey(e, "blinds")}
          className={cn(
            "cursor-pointer select-none",
            "px-2 py-1",
            "transition-colors duration-200",
            activeCategory === "blinds"
              ? "text-foreground font-semibold"
              : "text-muted-foreground"
          )}
        >
          <span className="block font-serif text-2xl md:text-3xl">Blinds</span>
          <span className="block text-sm text-muted-foreground mt-1">Explore our blinds collection</span>
        </div>
      </div>
    </nav>
  );
};

export default CategoryMenu;
