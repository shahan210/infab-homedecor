import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Sparkles, Wind, Leaf } from "lucide-react";
import { projects } from "@/data/projects";

const Comforter: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryImages = projects
    .flatMap((p: any) => (p.images && p.images.length ? p.images : []))
    .slice(0, 6);

  const features = [
    {
      icon: Wind,
      title: "Temperature Control",
      description: "Breathable materials that adapt to your body temperature for year-round comfort."
    },
    {
      icon: Shield,
      title: "Premium Quality",
      description: "High-grade fills and fabrics that maintain their loft and softness over years."
    },
    {
      icon: Sparkles,
      title: "Luxurious Feel",
      description: "Soft, cloud-like comfort that transforms your bed into a cozy sanctuary."
    },
    {
      icon: Leaf,
      title: "Natural Materials",
      description: "Sustainable, eco-friendly options including organic cotton and bamboo blends."
    }
  ];

  return (
    <Layout>
      <Helmet>
        <title>Premium Comforters - Luxury Bedding | Infab Homedecor</title>
        <meta
          name="description"
          content="Discover our collection of premium comforters designed for ultimate comfort and warmth. Crafted with quality materials for restful sleep every night."
        />
        <meta
          name="keywords"
          content="comforters, premium bedding, luxury comforters, warm bedding, quality comforters, bedroom accessories"
        />
      </Helmet>

      {/* Hero with Image Background */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/80 to-charcoal/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=80"
          alt="Luxury comforter"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 lg:px-8 text-center text-white">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 opacity-0 animate-fade-in-up">
            Comforters
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Experience the perfect blend of warmth, elegance, and comfort
          </p>
          <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Button asChild variant="default" size="lg" className="bg-gold hover:bg-gold-dark text-white">
              <Link to="/contact">
                Explore Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Why Choose Our Comforters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every detail crafted for your ultimate comfort and peace of mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-cream-dark rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image + Content Split */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80"
                alt="Comforter details"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-gold font-medium text-sm uppercase tracking-wider">Premium Materials</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
                Designed for Restful Nights
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Our comforters balance warmth with breathability, weight with softness. We select materials that regulate temperature naturally, keeping you comfortable year-round without overheating or excess bulk.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you prefer lightweight down-alternative fills or luxurious natural down, every comforter is chosen for its ability to create a cozy, inviting sleep environment.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Quality That Lasts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Premium fills and carefully selected fabrics that maintain their beauty over time
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="group relative overflow-hidden rounded-2xl bg-cream-dark p-8 hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4 relative z-10">
                Premium Fills
              </h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                High-quality down, down-alternative, or cotton fills that provide excellent insulation while remaining lightweight and breathable.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-cream-dark p-8 hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4 relative z-10">
                Breathable Fabrics
              </h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                Egyptian cotton, bamboo, or microfiber shells with high thread counts ensure durability and a luxurious hand feel.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-cream-dark p-8 hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4 relative z-10">
                Expert Construction
              </h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                Box-stitch or baffle-box construction prevents fill shifting, maintaining even warmth and consistent loft throughout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 lg:py-28 bg-charcoal text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Styled Spaces
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Browse beautifully styled bedrooms from our recent projects
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {galleryImages && galleryImages.length ? (
              galleryImages.map((src: string, i: number) => (
                <div
                  key={i}
                  className="relative h-64 md:h-80 rounded-xl overflow-hidden group cursor-pointer"
                >
                  <img
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center text-gray-300">
                No images available
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 lg:py-28 bg-gold text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Sleep?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
            Explore our comforter collection or visit our showroom to experience the quality firsthand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="default" className="bg-white text-charcoal hover:bg-gray-100">
              <Link to="/contact">Start an Enquiry</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section> */}
    </Layout>
  );
};

export default Comforter;
