import { useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import {
  curtainsProducts,
  sofasProducts,
  mattressProducts,
  accessoriesProducts,
  Product,
} from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const location = useLocation();

  // Ensure page always loads at top (fix for router DOM bug)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Determine product collection and page context
  let products: Product[] = [];
  let basePath = "";
  let pageTitle = "";

  if (location.pathname.includes("/curtains-blinds")) {
    products = curtainsProducts;
    basePath = "/curtains-blinds";
    pageTitle = "Curtains & Blinds";
  } else if (location.pathname.includes("/sofas")) {
    products = sofasProducts;
    basePath = "/sofas";
    pageTitle = "Sofas";
  } else if (location.pathname.includes("/mattress")) {
    products = mattressProducts;
    basePath = "/mattress";
    pageTitle = "Mattresses";
  } else if (location.pathname.includes("/accessories")) {
    products = accessoriesProducts;
    basePath = "/accessories";
    pageTitle = "Accessories";
  }

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-3xl font-semibold mb-4">
            Product Not Found
          </h1>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              The item you're looking for isn't available — try browsing the
              catalogue or contact our team for help.
            </p>
            <Button asChild variant="outline">
              <Link to={basePath || "/"}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to {pageTitle || "Products"}
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb / Back */}
      <section className="py-4 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            to={basePath}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {pageTitle}
          </Link>
        </div>
      </section>

      {/* Hero / Product Intro */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Image / mood */}
            <div className="rounded-lg overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover aspect-square"
              />
            </div>

            {/* Right: Overview */}
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-wider text-gold">
                {product.category}
              </p>

              <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                {product.name}
              </h1>

              {/* Brand / Story intro (tone: home decor, warm, expert) */}
              <p className="text-lg text-muted-foreground leading-relaxed">
                At [Your Company Name], we craft thoughtful window treatments
                that transform light and mood. This piece pairs heritage
                material with considered construction — designed for lasting
                beauty in modern homes.
              </p>

              {/* Short product blurb */}
              <p className="text-base text-foreground/90">
                {product.description}
              </p>

              {/* Primary CTA cluster */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="gold" size="lg" className="flex-1">
                  <Link
                    to={{
                      pathname: "/contact",
                    }}
                    state={{
                      subject: `Enquiry: ${product.name}`,
                      ref: location.pathname,
                    }}
                  >
                    Enquire about this design
                  </Link>
                </Button>
                {/* add whatapp no  */}
                <Button asChild variant="outline" size="lg" className="flex-1">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Hello! I'm interested in ${product.name}. Could you assist me?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a design consult
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features + Story */}
      <section className="py-8 lg:py-12 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Features */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Why this works
              </h2>
              <p className="text-muted-foreground mb-6">
                Thoughtful details that amplify comfort, light, and longevity.
                Below are the characteristics our design and production teams
                prioritise for every window treatment.
              </p>

              <ul className="space-y-3">
                {product.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials & Care + Specs */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Materials & Care
              </h3>
              <div className="mb-6 space-y-2 text-muted-foreground">
                {product.details.map((detail, i) => (
                  <div key={i} className="flex justify-between">
                    <span className="text-sm">{detail.label}</span>
                    <span className="text-foreground font-medium">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                For your home
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you're refreshing a living room or designing a layered
                bedroom scheme, our team can advise on fabric, lining and
                installation. We offer made-to-measure options and expert
                installation for a flawless finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visuals / Inspiration row (simple gallery of product + variants) */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-4 lg:px-8">
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
            Inspiration
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* show the main image and some other product images from the same collection where available */}
            <div className="h-36 rounded-lg overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={`${product.name} - main`}
                className="w-full h-full object-cover"
              />
            </div>
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((p) => (
                <div
                  key={p.id}
                  className="h-36 rounded-lg overflow-hidden bg-muted"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA / Contact reminder */}
      <section className="py-12 lg:py-16 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-xl font-semibold text-foreground">
                Ready to transform your windows?
              </h4>
              <p className="text-muted-foreground">
                Our designers are happy to advise on fabric, linings and layout
                — no hard sell, just great suggestions.
              </p>
            </div>

            <div className="flex gap-3">
              <Button asChild variant="gold">
                <Link to="/contact">Start an enquiry</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Visit our showroom</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
