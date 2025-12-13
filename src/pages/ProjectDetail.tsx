import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Calendar,
  Download,
  Image as ImageIcon,
} from "lucide-react";
import { projects } from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  const handleDownloadPDF = () => {
    if (project?.pdfPath) {
      // Open the PDF in a new tab
      window.open(project.pdfPath, "_blank");
    } else {
      // Fallback if no PDF is available
      alert("PDF document not available for this project.");
    }
  };

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-3xl font-semibold mb-4">
            Project Not Found
          </h1>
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

      {/* Project Gallery & Download Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-cream-dark via-white to-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center gap-2 bg-gold/10 rounded-full px-6 py-2 mb-4">
                <ImageIcon className="w-5 h-5 text-gold" />
                <span className="text-gold font-semibold text-sm uppercase tracking-wider">
                  Project Gallery
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Visual Highlights
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore the stunning details and craftsmanship of this project
                through our curated gallery
              </p>
            </div>

            {/* Gallery Grid - 4 Images */}
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {/* Large Featured Image - Top Left */}
              <div className="md:row-span-2 relative group overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={project.images[0]}
                  alt={`${project.title} - Featured`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-white font-semibold text-lg">
                      Featured View
                    </p>
                    <p className="text-white/70 text-sm">
                      Main project highlight
                    </p>
                  </div>
                </div>
              </div>

              {/* Top Right Image */}
              <div className="relative group overflow-hidden rounded-2xl shadow-xl h-64 md:h-auto">
                <img
                  src={project.images[1] || project.image}
                  alt={`${project.title} - View 2`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Bottom Right Image */}
              <div className="relative group overflow-hidden rounded-2xl shadow-xl h-64 md:h-auto">
                <img
                  src={project.images[2] || project.image}
                  alt={`${project.title} - View 3`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>

            {/* Download Card - Only show if PDF is available */}
            {project.pdfPath && (
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal to-charcoal-light text-white shadow-2xl">
              <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center p-8 lg:p-16">
                {/* Left Side - Image Preview */}
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gold/20 rounded-2xl blur-xl group-hover:bg-gold/30 transition-all duration-500" />
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                    <img
                      src={project.images[3] || project.image}
                      alt={`${project.title} - Preview`}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <ImageIcon className="w-6 h-6 text-gold" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">
                            Complete Gallery
                          </p>
                          <p className="text-white/60 text-sm">
                            High-resolution images
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Download Info */}
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                    Download Full Project Details
                  </h3>
                  <p className="text-white/80 text-lg leading-relaxed mb-6">
                    Get the complete project portfolio including detailed
                    specifications, material lists, floor plans, and additional
                    high-resolution imagery in a comprehensive PDF document.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center mt-1">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Complete Documentation
                        </p>
                        <p className="text-white/60 text-sm">
                          All project details & specifications
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center mt-1">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          High-Quality Images
                        </p>
                        <p className="text-white/60 text-sm">
                          Professional photography collection
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center mt-1">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          Design Insights
                        </p>
                        <p className="text-white/60 text-sm">
                          Behind-the-scenes process & materials
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleDownloadPDF}
                    size="lg"
                    className="bg-gold hover:bg-gold-dark text-white w-full md:w-auto group"
                  >
                    <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                    Download Project PDF
                  </Button>
                  <p className="text-white/40 text-xs mt-4">
                    PDF format • Optimized for viewing and printing
                  </p>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>
      </section>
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
                  <div
                    key={index}
                    className="aspect-[4/3] rounded-lg overflow-hidden"
                  >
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
