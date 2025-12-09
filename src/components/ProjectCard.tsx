import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface ProjectCardProps {
  id: string;
  title: string;
  location: string;
  image: string;
  category: string;
  className?: string;
  style?: CSSProperties;
}

const ProjectCard = ({
  id,
  title,
  location,
  image,
  category,
  className,
  style,
}: ProjectCardProps) => {
  return (
    <Link
      to={`/projects/${id}`}
      style={style}
      className={cn(
        "group relative block overflow-hidden rounded-lg aspect-[4/3]",
        className
      )}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary-foreground">
        <p className="text-xs uppercase tracking-wider text-gold mb-2">
          {category}
        </p>
        <h3 className="font-serif text-xl font-medium mb-1">{title}</h3>
        <p className="text-secondary-foreground/70 text-sm">{location}</p>
        <div className="mt-4 flex items-center gap-2 text-gold text-sm font-medium opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          View Project <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;