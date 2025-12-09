import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import CategoryMenu from "@/components/CategoryMenu";
import { curtainsProducts, curtainsCategories } from "@/data/products";

const CurtainsBlinds = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? curtainsProducts
      : curtainsProducts.filter((p) => p.categoryId === activeCategory);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (categoryId !== "all") {
      const element = document.getElementById(`category-${categoryId}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 lg:py-20 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4 opacity-0 animate-fade-in-up">
              Curtains & Blinds
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Discover our collection of premium window treatments, from flowing sheer curtains to modern motorized blinds.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Category Menu - Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <CategoryMenu
                categories={curtainsCategories}
                activeCategory={activeCategory}
                onCategoryClick={handleCategoryClick}
              />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  {filteredProducts.length} products
                </p>
              </div>

              {activeCategory === "all" ? (
                // Show all products grouped by category
                <div className="space-y-16">
                  {curtainsCategories
                    .filter((c) => c.id !== "all")
                    .map((category) => {
                      const categoryProducts = curtainsProducts.filter(
                        (p) => p.categoryId === category.id
                      );
                      if (categoryProducts.length === 0) return null;
                      return (
                        <div key={category.id} id={`category-${category.id}`}>
                          <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                            {category.name}
                          </h2>
                          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {categoryProducts.map((product, index) => (
                              <ProductCard
                                key={product.id}
                                {...product}
                                basePath="/curtains-blinds"
                                className="opacity-0 animate-fade-in"
                                style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : (
                // Show filtered products
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      basePath="/curtains-blinds"
                      className="opacity-0 animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CurtainsBlinds;