import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
}

interface CategoryMenuProps {
  categories: Category[];
  activeCategory?: string;
  onCategoryClick: (categoryId: string) => void;
}

const CategoryMenu = ({
  categories,
  activeCategory,
  onCategoryClick,
}: CategoryMenuProps) => {
  return (
    <nav className="sticky top-24 space-y-1">
      <h3 className="font-serif text-lg font-medium mb-4 text-foreground">
        Categories
      </h3>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryClick(category.id)}
          className={cn(
            "block w-full text-left px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200",
            activeCategory === category.id
              ? "bg-gold text-secondary"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          {category.name}
        </button>
      ))}
    </nav>
  );
};

export default CategoryMenu;