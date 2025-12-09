import React, { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import Image1 from "../assests/Image/Pic_7.jpg";
import Image2 from "../assests/Image/Pic_4.jpg";
import { motion, Variants } from "framer-motion";

/**
 * Full Index page with Framer Motion reveal animations applied to sections
 * (Hero section is intentionally left un-animated as requested).
 */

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

// Framer Motion variants for reveal
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Index: React.FC = () => {
  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, []);

  return (
    <Layout>
      {/* Hero Section (unchanged / no animation) */}
      <HeroSection
        title="Transform Your Space Into a Sanctuary"
        subtitle="Premium home furnishings crafted for modern living. Discover timeless elegance in every detail."
        image="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920"
        primaryAction={{ text: "Explore Collection", href: "/curtains-blinds" }}
        secondaryAction={{ text: "View Projects", href: "/projects" }}
      />

      {/* --- NEW: Three stacked Sections describing Infab (replaces previous Explore cards) --- */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8 space-y-12">
          {/* Section 1: What We Do */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            variants={revealVariants}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                What We Do
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Infab is a premium home decor company specializing in bespoke
                window treatments, handcrafted upholstery, and curated
                furnishings. From concept to installation, we deliver beautiful,
                functional interiors tailored to each client's taste and
                lifestyle.
              </p>
              <p className="text-muted-foreground">
                Our services include custom curtains & blinds, mattress and
                bedroom solutions, project-based interior fit-outs, and expert
                consultations to ensure your space reflects your vision.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden aspect-[4/3]">
              <img
                src={Image1}
                alt="What we do - Infab"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Section 2: Our Approach */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            variants={revealVariants}
            className="bg-cream-dark rounded-2xl p-8 md:p-12"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                  Our Approach
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  At Infab, we combine thoughtful design with meticulous
                  craftsmanship. We begin with a design consultation to
                  understand your requirements, followed by tailored product
                  selection and precision installation. Every detail — from
                  fabric choice to hardware finish — is chosen to enhance
                  comfort, longevity, and aesthetics.
                </p>
                <ul className="list-inside list-disc text-muted-foreground space-y-2">
                  <li>Personalized design consultations</li>
                  <li>High-quality materials & sustainable sourcing</li>
                  <li>Professional measurement and installation</li>
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-lg overflow-hidden h-40 md:h-48">
                  <img
                    src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200"
                    alt="Our approach - Infab"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden h-40 md:h-48">
                  <img
                    src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200"
                    alt="Craftsmanship - Infab"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section 3: Why Choose Infab */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            variants={revealVariants}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div className="order-2 lg:order-1">
              <div className="rounded-lg overflow-hidden aspect-[4/3]">
                <img
                  src={Image2}
                  alt="Why choose Infab"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Why Choose Infab
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                With over a decade of experience, Infab blends design
                sensibility with practical expertise. We prioritise quality,
                timely delivery, and exceptional customer service — ensuring
                each project is executed with care and professionalism.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-border bg-background">
                  <h4 className="font-medium text-foreground mb-1">
                    Custom Solutions
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Tailored products to fit your space.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-background">
                  <h4 className="font-medium text-foreground mb-1">
                    Trusted Craftsmanship
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Skilled artisans and premium materials.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-background">
                  <h4 className="font-medium text-foreground mb-1">
                    Project Management
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    End-to-end coordination for smooth delivery.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-background">
                  <h4 className="font-medium text-foreground mb-1">
                    Aftercare
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Support and guidance post-installation.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section (unchanged content but animated reveal) */}
      <motion.section
        className="py-20 lg:py-28"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={revealVariants}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Our Collections
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore our curated selection of premium home furnishings,
              designed to elevate every room.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to={category.href}
                className="group relative overflow-hidden rounded-lg aspect-[3/4] opacity-0 animate-fade-in"
                style={
                  { animationDelay: `${index * 0.1}s` } as React.CSSProperties
                }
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
      </motion.section>

      {/* Featured Projects Section (animated) */}
      <motion.section
        className="py-20 lg:py-28 bg-cream-dark"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={revealVariants}
      >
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
              <motion.div
                key={(project as any).id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <ProjectCard
                  {...project}
                  className="opacity-0 animate-fade-in"
                  style={
                    {
                      animationDelay: `${index * 0.15}s`,
                    } as React.CSSProperties
                  }
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Teaser (animated) */}
      <motion.section
        className="py-20 lg:py-28"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={revealVariants}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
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
                At Infab, we believe every space deserves to be extraordinary.
                Our team of design experts curates the finest home furnishings
                from around the world, ensuring each piece meets our exacting
                standards for quality, craftsmanship, and timeless style.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From custom window treatments to bespoke furniture, we work with
                you to create interiors that reflect your unique vision and
                lifestyle.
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
      </motion.section>

      {/* --- NEW: Lightweight Contact Navigation (not a full form) (animated) --- */}
      <motion.section
        className="py-12 lg:py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={revealVariants}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="rounded-xl border border-border p-10 bg-background/70 backdrop-blur-sm shadow-sm">
            <div className="text-center space-y-4">
              <h3 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                Let’s Bring Your Vision to Life
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Whether you're refreshing a single room or designing an entire
                home, Infab’s experts are here to craft a space that reflects
                your style, comfort, and lifestyle. Tell us about your project —
                we’d love to collaborate.
              </p>

              <div className="pt-4">
                <Button asChild variant="gold" size="lg">
                  <Link to="/contact">Talk to Our Design Team</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section (animated) */}
      {/* <motion.section
        className="py-20 lg:py-28 bg-secondary"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={revealVariants}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-secondary-foreground mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Schedule a consultation with our design experts and discover how
            Infab can bring your vision to life.
          </p>
          <Button asChild variant="gold" size="lg">
            <Link to="/contact">
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </motion.section> */}
    </Layout>
  );
};

export default Index;
