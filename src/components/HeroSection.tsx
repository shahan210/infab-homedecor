import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  image: string;
  primaryAction?: {
    text: string;
    href: string;
  };
  secondaryAction?: {
    text: string;
    href: string;
  };
}

const HeroSection = ({
  title,
  subtitle,
  image,
  primaryAction,
  secondaryAction,
}: HeroSectionProps) => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt="Hero background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-6">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-secondary-foreground leading-tight opacity-0 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {title}
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/80 leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            {subtitle}
          </p>
          {(primaryAction || secondaryAction) && (
            <div className="flex flex-wrap gap-4 pt-4 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              {primaryAction && (
                <Button asChild variant="gold" size="lg">
                  <Link to={primaryAction.href}>
                    {primaryAction.text}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
              {secondaryAction && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10"
                >
                  <Link to={secondaryAction.href}>{secondaryAction.text}</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;