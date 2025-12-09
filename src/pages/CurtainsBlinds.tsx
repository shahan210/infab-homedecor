import { useState } from "react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import CategoryMenu from "@/components/CategoryMenu";
import { curtainsProducts, curtainsCategories } from "@/data/products";

const CurtainsBlinds: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"all" | "curtains" | "blinds">("all");

  // Determine which category ids are blinds vs curtains (based on category name)
  const blindCategoryIds = curtainsCategories
    .filter((c) => /blind/i.test(c.name))
    .map((c) => c.id);

  const curtainCategoryIds = curtainsCategories
    .filter((c) => c.id !== "all" && !/blind/i.test(c.name))
    .map((c) => c.id);

  // Split products into two buckets
  const curtainsOnlyProducts = curtainsProducts.filter((p) =>
    curtainCategoryIds.includes(p.categoryId)
  );
  const blindsOnlyProducts = curtainsProducts.filter((p) =>
    blindCategoryIds.includes(p.categoryId)
  );

  // Handler used by CategoryMenu (supports "curtains" | "blinds" | legacy category ids)
  const handleCategoryClick = (categoryId: string) => {
    if (categoryId === "curtains") {
      setActiveCategory("curtains");
      const firstCurtain = curtainCategoryIds[0];
      if (firstCurtain) {
        const el = document.getElementById(`category-${firstCurtain}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (categoryId === "blinds") {
      setActiveCategory("blinds");
      const firstBlind = blindCategoryIds[0];
      if (firstBlind) {
        // ensure target exists then scroll
        setTimeout(() => {
          const el = document.getElementById(`blinds-section`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
      return;
    }

    // Legacy: a specific category id clicked — scroll to that category section if it exists
    if (categoryId === "all") {
      setActiveCategory("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(`category-${categoryId}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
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
            <p
              className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Discover our collection of premium window treatments, from flowing sheer curtains to modern motorized blinds.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Sidebar: Curtains / Blinds control (CategoryMenu) */}
            <aside className="lg:w-64 shrink-0">
              <CategoryMenu
                categories={curtainsCategories}
                activeCategory={activeCategory}
                onCategoryClick={handleCategoryClick}
              />
            </aside>

            {/* Main Column: Two simple sections (Curtains, then Blinds) */}
            <div className="flex-1">
              {/* Product count (optional — shows total number) */}
              <div id="products-top" className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">{curtainsProducts.length} products</p>
              </div>

              {/* Curtains Section */}
              <div id="curtains-section" className="mb-16">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Curtains
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {curtainsOnlyProducts.map((product, index) => (
                    // override the category prop to hide category text in the listing
                    <ProductCard
                      key={product.id}
                      {...product}
                      // override category displayed on the card (keeps underlying product object intact)
                      category={""}
                      basePath="/curtains-blinds"
                      className="opacity-0 animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
                    />
                  ))}
                </div>
              </div>

              {/* Blinds Section */}
              <div id="blinds-section" className="mb-16">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Blinds
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {blindsOnlyProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      category={""} // hide category label in listing
                      basePath="/curtains-blinds"
                      className="opacity-0 animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CurtainsBlinds;
