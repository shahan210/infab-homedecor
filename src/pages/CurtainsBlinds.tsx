import { useState } from "react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import CategoryMenu from "@/components/CategoryMenu";
import { curtainsProducts, curtainsCategories } from "@/data/products";
import { useEffect } from "react";

const CurtainsBlinds: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "curtains" | "blinds"
  >("all");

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

  // Helper: robust scroll to element by id with sticky-header offset + focus for accessibility
  const scrollToId = (id: string) => {
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) {
      // fallback to top of products if target not present
      const top = document.getElementById("products-top");
      if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // compute sticky header height if any
    const header = document.querySelector("header");
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const offset = 16; // small gap from top

    const targetY =
      window.pageYOffset +
      el.getBoundingClientRect().top -
      headerHeight -
      offset;
    window.scrollTo({ top: targetY, behavior: "smooth" });

    // accessibility: move keyboard focus to the section heading after scrolling
    // make the element focusable temporarily if needed
    const prevTabIndex = el.getAttribute("tabindex");
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    // focus without scrolling (we already scrolled)
    el.focus({ preventScroll: true } as FocusOptions);
    // restore tabindex if it wasn't originally present (leave it if it was intentionally set)
    if (prevTabIndex === null) el.removeAttribute("tabindex");
  };

  // Handler used by CategoryMenu (supports "curtains" | "blinds" | legacy category ids)
  const handleCategoryClick = (categoryId: string) => {
    if (categoryId === "curtains") {
      setActiveCategory("curtains");
      // Scroll to the stable curtains section id
      scrollToId("curtains-section");
      return;
    }

    if (categoryId === "blinds") {
      setActiveCategory("blinds");
      // Scroll to the stable blinds section id
      scrollToId("blinds-section");
      return;
    }

    // Legacy: a specific category id clicked — scroll to that category section if it exists
    if (categoryId === "all") {
      setActiveCategory("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // For legacy numeric/string category ids we keep the previous pattern of targeting
    // an element with id `category-<id>` so existing markup remains compatible.
    const el = document.getElementById(`category-${categoryId}`);
    if (el) {
      // compute the same offset-aware scroll as above
      scrollToId(`category-${categoryId}`);
    } else {
      // fallback: scroll to curtains or blinds depending on which bucket the categoryId belongs to
      if (curtainCategoryIds.includes(categoryId))
        scrollToId("curtains-section");
      else if (blindCategoryIds.includes(categoryId))
        scrollToId("blinds-section");
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  useEffect(() => {
    // force scroll to top every time this page is mounted
    window.scrollTo(0, 0);
  }, []);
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
              Discover our collection of premium window treatments, from flowing
              sheer curtains to modern motorized blinds.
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
              <div
                id="products-top"
                className="mb-6 flex items-center justify-between"
              >
                <p className="text-muted-foreground">
                  {curtainsProducts.length} products
                </p>
              </div>

              {/* Curtains Section - stable id */}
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
                      style={
                        {
                          animationDelay: `${index * 0.05}s`,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Blinds Section - stable id */}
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
                      style={
                        {
                          animationDelay: `${index * 0.05}s`,
                        } as React.CSSProperties
                      }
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
