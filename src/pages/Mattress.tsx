// src/pages/Mattress.tsx
import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

const Mattress: React.FC = () => {
  // router scroll bug fix: always start at top when this page mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Build a small inspiration gallery from projects (fallbacks handled)
  const galleryImages = projects
    .flatMap((p: any) => (p.images && p.images.length ? p.images : []))
    .slice(0, 8);

  return (
    <Layout>
      <Helmet>
        <title>Premium Mattresses - Better Sleep Solutions | Infab Homedecor</title>
        <meta
          name="description"
          content="Experience better sleep with our premium mattresses. Thoughtfully engineered for comfort and support. Quality materials and expert construction."
        />
        <meta
          name="keywords"
          content="mattresses, premium mattresses, sleep solutions, quality mattresses, comfortable mattresses, bedroom furniture, sleep comfort"
        />
      </Helmet>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 opacity-0 animate-fade-in-up">
              Mattresses — Better Sleep, Thoughtfully Engineered
            </h1>
            <p
              className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Sleep shapes wellbeing. Our approach to mattresses combines materials science with considered construction so you wake rested and supported.
            </p>

            <div className="mt-6 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button asChild variant="gold" size="lg">
                <Link to="/contact">
                  Consult with our sleep experts
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sleep Science */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Why mattress design matters
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A mattress is a system — layers working together to support spinal alignment, regulate temperature and reduce pressure. Thoughtful engineering turns materials into restorative sleep.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We balance firmness curves, zoned support and breathability to suit different bodies and sleep positions rather than relying on a one-size-fits-all approach.
              </p>
            </div>

            <div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <img
                  src="https://m.media-amazon.com/images/I/81ouFuSvc3L._SX679_.jpg"
                  alt="Mattress cross section"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Construction & Layers */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Construction & layers
            </h2>
            <p className="text-muted-foreground text-lg">
              From comfort foams to zoned springs, each layer performs a role. Below are the elements we prioritise when specifying mattresses.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-foreground">Comfort Layer</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Softer foams or natural fibres that create the initial feel and contour to the body.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-foreground">Support Core</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                High resilience foams or pocketed coils that preserve posture and resist sagging.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-foreground">Breathability & Finish</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Permeable covers, phase-change fabrics or airflow channels that help maintain a comfortable sleep temperature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Care */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">Materials & longevity</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We specify durable, tested materials — premium foams, natural fibre comfort layers and robust covers — to ensure both performance and longevity.
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li><strong>High-resilience foams:</strong> retain rebound and support over years.</li>
                <li><strong>Pocketed coils:</strong> targeted support and improved motion isolation.</li>
                <li><strong>Natural overlays:</strong> wool or cotton blends for breathability and comfort.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-foreground mb-3">Care & maintenance</h3>
              <div className="grid grid-cols-1 gap-3 text-muted-foreground">
                <div>
                  <p className="text-sm"><strong>Rotate periodically</strong> (unless the mattress is one-sided) to even wear.</p>
                </div>
                <div>
                  <p className="text-sm"><strong>Use a protector</strong> to guard against spills and prolong the cover's life.</p>
                </div>
                <div>
                  <p className="text-sm"><strong>Air regularly</strong> — occasional airing helps reduce moisture build-up and keeps fibres fresh.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to choose */}
      <section className="py-16 lg:py-20 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">How to choose the right mattress</h2>
            <p className="text-muted-foreground">A few practical points to consider when selecting your mattress.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Sleep position</h4>
              <p className="text-muted-foreground text-sm">Side sleepers often prefer a slightly softer top layer; back and stomach sleepers may need firmer support for spinal alignment.</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Partner needs</h4>
              <p className="text-muted-foreground text-sm">Consider motion isolation and dual-firmness options if you and your partner have different preferences.</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Trial & warranty</h4>
              <p className="text-muted-foreground text-sm">Look for generous trial periods and clear warranty terms that cover sagging and manufacturing faults.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration Gallery */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">Inspiration</h2>
            <p className="text-muted-foreground">Images from projects and installations showing mattress styling and bedroom layouts.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {galleryImages && galleryImages.length ? (
              galleryImages.map((src: string, i: number) => (
                <div key={i} className="h-40 md:h-48 rounded-lg overflow-hidden shadow-sm">
                  <img src={src} alt={`Inspiration ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center text-muted-foreground">
                No images available — view our projects for more inspiration.
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 lg:py-20 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Why choose our mattresses</h3>
            <p className="text-muted-foreground">A focus on sleep quality, tested materials and a service-led approach.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <h4 className="font-medium text-foreground mb-2">Engineered for sleep</h4>
              <p className="text-muted-foreground text-sm">Layered support tailored to different sleep needs.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Built to last</h4>
              <p className="text-muted-foreground text-sm">Quality components and transparent warranties.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Expert guidance</h4>
              <p className="text-muted-foreground text-sm">Personal consultations to find the right match for your home and body.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-xl font-semibold text-foreground">Ready for better sleep?</h4>
              <p className="text-muted-foreground">Book a consultation or visit our showroom — we'll help you choose the mattress that's right for you.</p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="gold">
                <Link to="/contact">Start an enquiry</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/showroom">Visit our showroom</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Mattress;
