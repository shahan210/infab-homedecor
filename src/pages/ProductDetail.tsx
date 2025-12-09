import { useParams, Link, useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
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

  // Determine which product collection to use based on the URL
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
          <Button asChild variant="outline">
            <Link to={basePath || "/"}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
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

      {/* Product Content */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <p className="text-sm uppercase tracking-wider text-gold mb-2">
                  {product.category}
                </p>
                <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="text-2xl text-gold font-medium">{product.price}</p>
              </div>

              <p className="text-muted-foreground leading-relaxed text-lg">
                {product.description}
              </p>

              {/* Features */}
              <div className="bg-cream-dark rounded-lg p-6">
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <Check className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Details */}
              <div>
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                  Specifications
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {product.details.map((detail, index) => (
                    <div key={index} className="border-b border-border pb-3">
                      <p className="text-sm text-muted-foreground mb-1">
                        {detail.label}
                      </p>
                      <p className="text-foreground font-medium">
                        {detail.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gold" size="lg" className="flex-1">
                  Request Quote
                </Button>
                <Button asChild variant="outline" size="lg" className="flex-1">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;