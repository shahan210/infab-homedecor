import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: string;
  category: string;
  basePath: string;
  className?: string;
  style?: CSSProperties;
}

const ProductCard = ({
  id,
  name,
  image,
  price,
  category,
  basePath,
  className,
  style,
}: ProductCardProps) => {
  return (
    <Link
      to={`${basePath}/${id}`}
      style={style}
      className={cn(
        "group block overflow-hidden rounded-lg bg-card transition-all duration-300 hover:shadow-lg",
        className
      )}
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4 space-y-2">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          {category}
        </p>
        <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-gold transition-colors duration-200">
          {name}
        </h3>
        <p className="text-gold font-medium">{price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;