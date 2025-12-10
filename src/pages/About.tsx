import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Heart, Sparkles } from "lucide-react";
import { projects } from "@/data/projects";
import { useEffect } from "react";

const values = [
  {
    icon: Award,
    title: "Quality First",
    description:
      "We source only the finest materials and work with master craftsmen to ensure every piece meets our exacting standards.",
  },
  {
    icon: Users,
    title: "Client Focused",
    description:
      "Your vision drives everything we do. We listen, collaborate, and create spaces that truly reflect your lifestyle.",
  },
  {
    icon: Heart,
    title: "Passion for Design",
    description:
      "Design is our language. We approach every project with creativity, enthusiasm, and an unwavering attention to detail.",
  },
  {
    icon: Sparkles,
    title: "Timeless Elegance",
    description:
      "We believe in creating spaces that transcend trends—interiors that grow more beautiful with time.",
  },
];

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 opacity-0 animate-fade-in-up">
              Crafting Beautiful Spaces Since 2010
            </h1>
            <p
              className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Infab began with a simple belief: every home deserves to be a
              sanctuary. Today, we continue to bring that vision to life through
              exceptional furnishings and personalized design services.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded by Alexandra Chen in 2010, Infab emerged from a passion
                for transforming houses into homes. What started as a small
                boutique specializing in custom curtains has grown into a
                comprehensive home furnishing destination.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our journey has taken us around the world—sourcing the finest
                linens from Belgium, leathers from Italy, and silks from Asia.
                We've built relationships with artisans and manufacturers who
                share our commitment to quality and sustainability.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, with a team of talented designers and a showroom in the
                heart of the Design District, we continue to help clients create
                spaces that inspire, comfort, and endure.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-lg overflow-hidden ">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"
                  alt="Infab showroom"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground text-lg">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center space-y-4 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10">
                  <value.icon className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview Section (replaces team) */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Recent Projects
            </h2>
            <p className="text-muted-foreground text-lg">
              A selection of recent work — from bespoke window treatments to
              full-room transformations. Tap any image to explore our projects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects && projects.length ? (
              projects.slice(0, 6).map((project, idx) => {
                const img =
                  (project as any).images && (project as any).images.length
                    ? (project as any).images[0]
                    : "https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=1200";

                return (
                  <Link
                    to="/projects"
                    key={(project as any).id || idx}
                    className="group block rounded-lg overflow-hidden relative shadow-sm"
                  >
                    <img
                      src={img}
                      alt={(project as any).title || `Project ${idx + 1}`}
                      className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute left-4 bottom-4 text-white">
                      <h3 className="font-serif text-lg font-medium">
                        {(project as any).title || `Project ${idx + 1}`}
                      </h3>
                      {((project as any).location ||
                        (project as any).subtitle) && (
                        <p className="text-sm opacity-90">
                          {(project as any).location ||
                            (project as any).subtitle}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })
            ) : (
              // Fallback if no projects are present
              <>
                <Link
                  to="/projects"
                  className="group block rounded-lg overflow-hidden relative shadow-sm"
                >
                  <img
                    src="https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=1200"
                    alt="Project fallback"
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute left-4 bottom-4 text-white">
                    <h3 className="font-serif text-lg font-medium">
                      Our Projects
                    </h3>
                    <p className="text-sm opacity-90">
                      View full project gallery
                    </p>
                  </div>
                </Link>
              </>
            )}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-secondary-foreground mb-6">
            Let's Create Something Beautiful
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Ready to transform your space? Our design team is here to help bring your vision to life.
          </p>
          <Button asChild variant="gold" size="lg">
            <Link to="/contact">
              Start Your Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section> */}
    </Layout>
  );
};

export default About;
