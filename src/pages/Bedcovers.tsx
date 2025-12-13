import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Palette, Scissors, Heart } from "lucide-react";
import { projects } from "@/data/projects";

const Bedcovers: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryImages = projects
    .flatMap((p: any) => (p.images && p.images.length ? p.images : []))
    .slice(0, 6);

  const benefits = [
    {
      icon: Star,
      title: "Timeless Design",
      description: "Classic patterns and modern aesthetics that never go out of style."
    },
    {
      icon: Palette,
      title: "Rich Colors",
      description: "Carefully curated color palettes to complement any bedroom decor."
    },
    {
      icon: Scissors,
      title: "Expert Tailoring",
      description: "Precision stitching and finishing that showcases superior craftsmanship."
    },
    {
      icon: Heart,
      title: "Easy Care",
      description: "Machine-washable convenience without compromising on quality."
    }
  ];

  return (
    <Layout>
      <Helmet>
        <title>Premium Bedcovers & Bedspreads - Elegant Bedding | Infab Homedecor</title>
        <meta
          name="description"
          content="Discover our curated collection of premium bedcovers and bedspreads. Elegant designs, quality fabrics, and timeless style for your bedroom."
        />
        <meta
          name="keywords"
          content="bedcovers, bedspreads, premium bedding, luxury bedcovers, quilted bedspreads, bedroom linens, bed accessories"
        />
      </Helmet>

      {/* Hero with Overlay */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1600&q=80"
          alt="Elegant bedcover"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white opacity-0 animate-fade-in-up">
              Bedcovers
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Refined style meets everyday luxury in our curated collection
            </p>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button asChild variant="default" size="lg" className="bg-gold hover:bg-gold-dark text-white">
                <Link to="/contact">
                  Discover More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">500+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Designs Available</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">100%</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Premium Fabrics</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">5 Star</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Customer Rating</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Expert Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content + Image Alternating */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Form Meets Function</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
                Elegance in Every Thread
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                A well-chosen bedcover does more than protect—it anchors the room's design, adds texture, and creates visual warmth. We select bedcovers that bring together pattern, color, and material in harmonious balance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you prefer minimalist quilts, richly embroidered coverlets, or soft woven throws, our collection offers pieces that suit both modern and traditional interiors with equal ease.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gold/10 rounded-3xl -z-10" />
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80"
                alt="Bedcover details"
                className="rounded-2xl shadow-2xl w-full h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Exceptional quality and attention to detail in every piece
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300" />
                <div className="relative bg-white border-2 border-gold/20 rounded-2xl p-8 hover:border-gold/40 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-dark rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Showcase */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-cream-dark to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Crafted to Endure
              </h2>
              <p className="text-lg text-muted-foreground">
                Premium fabrics with meticulous attention to detail
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold"></span>
                  Premium Fabrics
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  From crisp cotton percale to soft brushed microfiber and luxurious silk blends—materials chosen for both beauty and durability.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold"></span>
                  Expert Stitching
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Quilting, embroidery, and hemming executed with precision to ensure structural integrity and refined appearance.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold"></span>
                  Thoughtful Design
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Patterns and textures selected to complement diverse decor styles, from classic to contemporary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 lg:py-28 bg-charcoal text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Design Inspiration
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Explore beautifully styled bedrooms featuring our bedcover collection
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
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-medium">View Details</span>
                  </div>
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
      {/* <section className="py-20 lg:py-28 bg-gradient-to-r from-gold to-gold-dark text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Transform Your Bedroom Today
            </h2>
            <p className="text-xl mb-10 opacity-90">
              Browse our bedcover collection or visit our showroom to experience the quality up close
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
        </div>
      </section> */}
    </Layout>
  );
};

export default Bedcovers;
