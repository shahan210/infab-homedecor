import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

const categories = [
  {
    name: "Curtains & Blinds",
    description: "Elegant window treatments for every style",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600",
    href: "/curtains-blinds",
  },
  {
    name: "Sofas",
    description: "Luxurious seating for modern living",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
    href: "/sofas",
  },
  {
    name: "Mattress",
    description: "Premium comfort for restful nights",
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600",
    href: "/mattress",
  },
  {
    name: "Accessories",
    description: "Finishing touches that complete your space",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    href: "/accessories",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Transform Your Space Into a Sanctuary"
        subtitle="Premium home furnishings crafted for modern living. Discover timeless elegance in every detail."
        image="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920"
        primaryAction={{ text: "Explore Collection", href: "/curtains-blinds" }}
        secondaryAction={{ text: "View Projects", href: "/projects" }}
      />

      {/* Categories Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Our Collections
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore our curated selection of premium home furnishings, designed to elevate every room.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to={category.href}
                className="group relative overflow-hidden rounded-lg aspect-[3/4] opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary-foreground">
                  <h3 className="font-serif text-xl font-medium mb-1">
                    {category.name}
                  </h3>
                  <p className="text-secondary-foreground/70 text-sm mb-4">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-gold text-sm font-medium opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Featured Projects
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                See how we've transformed spaces with our curated selections.
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard
                key={project.id}
                {...project}
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"
                  alt="Interior design studio"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gold/20 rounded-lg -z-10" />
            </div>
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                Crafting Elegance Since 2010
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                At Infab, we believe every space deserves to be extraordinary. Our team of design experts curates the finest home furnishings from around the world, ensuring each piece meets our exacting standards for quality, craftsmanship, and timeless style.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From custom window treatments to bespoke furniture, we work with you to create interiors that reflect your unique vision and lifestyle.
              </p>
              <Button asChild variant="gold" size="lg">
                <Link to="/about">
                  Learn Our Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-secondary-foreground mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Schedule a consultation with our design experts and discover how Infab can bring your vision to life.
          </p>
          <Button asChild variant="gold" size="lg">
            <Link to="/contact">
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;