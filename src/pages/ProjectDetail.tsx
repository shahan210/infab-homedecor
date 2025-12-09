import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, MapPin, Calendar } from "lucide-react";
import { projects } from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-3xl font-semibold mb-4">Project Not Found</h1>
          <Button asChild variant="outline">
            <Link to="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Image */}
      <section className="relative h-[60vh] lg:h-[70vh]">
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16">
          <div className="container mx-auto">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-secondary-foreground/70 hover:text-secondary-foreground mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-secondary-foreground mb-4">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-secondary-foreground/80">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" />
                {project.location}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gold" />
                {project.year}
              </span>
              <span className="px-3 py-1 bg-gold/20 rounded-full text-sm text-gold">
                {project.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  About This Project
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {project.details}
                </p>
              </div>

              {/* Gallery */}
              <div className="grid grid-cols-2 gap-4">
                {project.images.slice(1).map((image, index) => (
                  <div key={index} className="aspect-[4/3] rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`${project.title} - Image ${index + 2}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-cream-dark rounded-lg p-6">
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                  Services Provided
                </h3>
                <ul className="space-y-3">
                  {project.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-secondary rounded-lg p-6 text-secondary-foreground">
                <h3 className="font-serif text-lg font-medium mb-4">
                  Start Your Project
                </h3>
                <p className="text-secondary-foreground/70 text-sm mb-6">
                  Ready to transform your space? Let's discuss your vision.
                </p>
                <Button asChild variant="gold" className="w-full">
                  <Link to="/contact">
                    Get In Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;