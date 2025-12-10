import Layout from "@/components/layout/Layout";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { useEffect } from "react";

// Framer Motion variants for reveal
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      {/* Hero Section */}

      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 opacity-0 animate-fade-in-up">
              Our Projects
            </h1>
            <p
              className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Explore our portfolio of completed projects, from intimate
              residences to commercial spaces.
            </p>
          </div>
        </div>
      </section>
      {/* Why Our Projects Section (NEW: placed above hero) */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4 opacity-0 animate-fade-in-up">
              Our Projects — Built with Care, Shaped by Experience
            </h2>
            <p
              className="text-muted-foreground text-lg leading-relaxed mb-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.15s" }}
            >
              Over a decade of designing and installing interiors has taught us
              how to balance aesthetic intent with practical needs. Each project
              blends materials, craft and spatial thinking to deliver rooms that
              feel thoughtful and liveable.
            </p>

            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: "0.25s" }}
              >
                <h4 className="font-medium text-foreground mb-2">
                  Proven Expertise
                </h4>
                <p className="text-muted-foreground text-sm">
                  Years of experience executing residential and commercial
                  projects with an emphasis on detail and finish.
                </p>
              </div>

              <div
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: "0.35s" }}
              >
                <h4 className="font-medium text-foreground mb-2">
                  Collaborative Process
                </h4>
                <p className="text-muted-foreground text-sm">
                  We listen first — concepting alongside clients to ensure the
                  final result feels personal and authentic.
                </p>
              </div>

              <div
                className="opacity-0 animate-fade-in"
                style={{ animationDelay: "0.45s" }}
              >
                <h4 className="font-medium text-foreground mb-2">
                  Quality & Care
                </h4>
                <p className="text-muted-foreground text-sm">
                  From sourcing to installation, we maintain close quality
                  control and partner with specialist craftsmen.
                </p>
              </div>
            </div>

            {/* <div
              className="mt-8 opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.55s" }}
            >
              <Button asChild variant="gold" size="lg">
                <Link to="/contact">
                  Talk to our team
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div> */}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                {...project}
                className="opacity-0 animate-fade-in"
                style={
                  { animationDelay: `${index * 0.1}s` } as React.CSSProperties
                }
              />
            ))}
          </div>
        </div>
      </section>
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
    </Layout>
  );
};

export default Projects;
