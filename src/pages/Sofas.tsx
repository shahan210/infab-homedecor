// src/pages/SofasPage.tsx
import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

const SofasPage: React.FC = () => {
  // ensure page always loads at top (router scroll bug fix)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Build a small inspiration gallery from projects (graceful fallback)
  const galleryImages = projects
    .flatMap((p: any) => (p.images && p.images.length ? p.images : []))
    .slice(0, 8);

  return (
    <Layout>
      <Helmet>
        <title>Premium Sofas & Seating - Custom Upholstery | Infab Homedecor</title>
        <meta
          name="description"
          content="Discover our collection of premium sofas and seating. Comfort, craft, and character in every piece. Custom upholstery and thoughtful design."
        />
        <meta
          name="keywords"
          content="sofas, premium seating, custom upholstery, luxury sofas, comfortable seating, home furniture, interior design"
        />
      </Helmet>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 opacity-0 animate-fade-in-up">
              Sofas & Seating — Comfort, Craft, Character
            </h1>
            <p
              className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Sofas are more than furniture — they are the centre of domestic
              life. Here we explore what makes a great sofa: considered
              proportions, lasting construction, and materials that age with
              grace.
            </p>

            <div className="mt-6 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button asChild variant="gold" size="lg">
                <Link to="/contact">
                  Book a design consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Design with purpose
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A sofa should invite and support. Good design starts with
                proportion — seat depth, arm height and back angle — then
                balances those measures with the visual language of your room.
                We design seating to be experienced, not simply viewed.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you seek a sculptural statement piece or a low, relaxed
                sectional, the underlying approach is the same: clarity of form,
                quality of touch and ease of everyday use.
              </p>
            </div>

            <div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <img
                  src="https://mysleepyhead.com/media/catalog/product/a/f/affordable_sofa_16.jpg?width=955&height=955"
                  alt="Sofa design example"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Craftsmanship that endures
            </h2>
            <p className="text-muted-foreground text-lg">
              Our seating is built to last. We balance traditional joinery and
              hand-finishing with modern materials to produce sofas that keep
              their shape and character for years.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-foreground">
                Sturdy frames
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Kiln-dried hardwood frames with reinforced joints reduce
                long-term movement and maintain silhouette integrity.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-foreground">
                Thoughtful filling
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Combinations of high-resilience foam, natural fibres and
                feather-wrapped cores deliver comfort without premature sagging.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-foreground">
                Expert upholstering
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Precise tailoring, matched seams and considered detailing ensure
                each piece looks as good up close as it does at a distance.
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
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Materials & care
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Choosing the right fabric or leather defines both the look and
                longevity of a sofa. Performance weaves are excellent for busy
                family rooms; natural linens and velvets provide a more tactile,
                layered finish.
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  <strong>Performance fabrics:</strong> stain-resistant and easy
                  to maintain — ideal for active homes.
                </li>
                <li>
                  <strong>Natural fibres:</strong> linen and cotton blends that
                  develop pleasing wear and patina over time.
                </li>
                <li>
                  <strong>Leather:</strong> full-grain options which age
                  beautifully and can be restored when needed.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-foreground mb-3">
                Simple care tips
              </h3>
              <div className="grid grid-cols-1 gap-3 text-muted-foreground">
                <div>
                  <p className="text-sm">
                    <strong>Rotate cushions</strong> regularly to even out wear.
                  </p>
                </div>
                <div>
                  <p className="text-sm">
                    <strong>Vacuum</strong> with a soft brush to remove dust and
                    grit.
                  </p>
                </div>
                <div>
                  <p className="text-sm">
                    <strong>Address spills promptly</strong> — blot, don’t rub,
                    and follow the fabric’s care recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styling Tips */}
      <section className="py-16 lg:py-20 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Styling tips for sofas
            </h2>
            <p className="text-muted-foreground">
              Small choices — cushion scale, rug placement and proportion — have
              a big impact on how your sofa sits in a room.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Cushion balance</h4>
              <p className="text-muted-foreground text-sm">
                Mix scales and textures: one large lumbar, two smaller cushions
                and a tactile throw create an inviting composition.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Rug anchoring</h4>
              <p className="text-muted-foreground text-sm">
                Place the rug under the front legs or fully under the sofa to
                visually tie the seating area together.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Scale & sightlines</h4>
              <p className="text-muted-foreground text-sm">
                Allow for comfortable circulation — sofas that are too deep or
                too tall can overwhelm a small room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration Gallery */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Inspiration
            </h2>
            <p className="text-muted-foreground">
              A curated selection of rooms and seating schemes from our recent
              work.
            </p>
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

          {/* <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div> */}
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-20 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Why choose us</h3>
            <p className="text-muted-foreground">
              Thoughtful design, considered materials and a personal approach to every project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <h4 className="font-medium text-foreground mb-2">Made to last</h4>
              <p className="text-muted-foreground text-sm">Strong frames, quality fillings and careful finishing.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Tailored to you</h4>
              <p className="text-muted-foreground text-sm">Custom sizing, fabric choices and installation guidance.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Design-led</h4>
              <p className="text-muted-foreground text-sm">We prioritise proportion, comfort and aesthetic longevity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-xl font-semibold text-foreground">Ready to design your perfect sofa?</h4>
              <p className="text-muted-foreground">Book a consultation or visit our showroom — we’ll help you choose the right scale and finish.</p>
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

export default SofasPage;
