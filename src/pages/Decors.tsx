import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Home, Lightbulb, Gift, TrendingUp, Sofa, Frame } from "lucide-react";
import { projects } from "@/data/projects";

const Decors: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryImages = projects
    .flatMap((p: any) => (p.images && p.images.length ? p.images : []))
    .slice(0, 6);

  const categories = [
    {
      icon: Sofa,
      title: "Cushions & Throws",
      description: "Soft textiles in varied fabrics, patterns, and textures to add warmth and visual interest."
    },
    {
      icon: Gift,
      title: "Vases & Planters",
      description: "Ceramic, glass, and metal vessels perfect for fresh blooms or standalone sculptural presence."
    },
    {
      icon: Frame,
      title: "Wall Art & Mirrors",
      description: "Prints, frames, and reflective surfaces that anchor rooms and create focal points."
    },
    {
      icon: Lightbulb,
      title: "Candles & Lighting",
      description: "Ambient lighting and scented candles that add sensory dimension to your spaces."
    },
    {
      icon: Home,
      title: "Decorative Objects",
      description: "Trays, bowls, sculptures bringing finishing touches to shelves and surfaces."
    },
    {
      icon: TrendingUp,
      title: "Rugs & Runners",
      description: "Handwoven and machine-made rugs to ground seating areas and define zones."
    }
  ];

  return (
    <Layout>
      <Helmet>
        <title>Home Decor Accessories - Elegant Finishing Touches | Infab Homedecor</title>
        <meta
          name="description"
          content="Complete your home with our curated decor accessories. From cushions to throws, vases to wall art — the details that make a house feel like home."
        />
        <meta
          name="keywords"
          content="home decor, decorative accessories, cushions, throws, vases, wall art, home styling, interior accessories"
        />
      </Helmet>

      {/* Modern Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-dark via-white to-cream-dark">
        <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 opacity-0 animate-fade-in-up">
                Home Decor
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                The finishing touches that transform a house into a home
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                We curate pieces that balance form and function, helping you create spaces that feel both beautiful and lived-in.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <Button asChild variant="default" size="lg" className="bg-gold hover:bg-gold-dark text-white">
                  <Link to="/contact">
                    Explore Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/projects">View Projects</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gold/5 rounded-full blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80"
                alt="Home decor accessories"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Collection</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Decor for Every Space
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Carefully selected accessories that bring texture, color, and personality into every room
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-cream-dark to-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-gold/20"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-16 h-16 bg-white border-2 border-gold/30 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                  <category.icon className="w-8 h-8 text-gold group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                  {category.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-charcoal to-charcoal-light text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Philosophy</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6">
                Curated for Character
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                Great decor is about thoughtful selection, not excess. We believe in choosing fewer, better pieces—objects that add meaning, texture, or visual interest without cluttering your environment.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                From handwoven cushions to sculptural vases and artisan throws, our collection features items that work harmoniously together, allowing you to build a cohesive aesthetic over time.
              </p>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-gold mb-2">100%</div>
                <div className="text-sm text-white/70">Curated Selection</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mt-8">
                <div className="text-3xl font-bold text-gold mb-2">500+</div>
                <div className="text-sm text-white/70">Unique Pieces</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-gold mb-2">Expert</div>
                <div className="text-sm text-white/70">Styling Advice</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mt-8">
                <div className="text-3xl font-bold text-gold mb-2">Premium</div>
                <div className="text-sm text-white/70">Quality Materials</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styling Tips */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Styling with Purpose
              </h2>
              <p className="text-lg text-muted-foreground">
                Expert tips for creating harmonious, inviting spaces
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-gold">1</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  Group in Odd Numbers
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Arrangements of three or five objects create natural visual balance and harmony.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg md:mt-8">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-gold">2</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  Vary Heights
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Layer tall and short items for depth and dynamic composition that draws the eye.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-gold">3</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  Balance Color
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Repeat accent colors across the room to create cohesion and visual flow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Masonry */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Styled Spaces
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how we style decor accessories in real homes and projects
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {galleryImages && galleryImages.length ? (
              galleryImages.map((src: string, i: number) => (
                <div
                  key={i}
                  className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                    i === 0 || i === 3 ? 'md:row-span-2 h-96 md:h-full' : 'h-48 md:h-64'
                  }`}
                >
                  <img
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <p className="text-white font-semibold mb-1">View Project</p>
                      <p className="text-white/70 text-sm">Click to explore</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-muted-foreground py-20">
                No images available
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      {/* <section className="py-20 lg:py-28 bg-gradient-to-r from-gold via-gold-light to-gold text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to Elevate Your Interiors?
            </h2>
            <p className="text-xl mb-10 opacity-90">
              Browse our decor collection or schedule a consultation to discuss styling your space
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="default" className="bg-white text-charcoal hover:bg-gray-100">
                <Link to="/contact">Start an Enquiry</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/projects">View All Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section> */}
    </Layout>
  );
};

export default Decors;
