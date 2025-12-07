import { MapPin, Bed, Bath, Square, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { cn } from "../../lib/utils";

interface PropertyCardProps {
  image: string;
  name: string;
  location: string;
  type: string;
  price: string;
  beds?: number;
  baths?: number;
  area?: string;
  status?: "available" | "limited" | "sold-out";
  className?: string;
}

const statusConfig = {
  available: { label: "Available", className: "bg-success text-success-foreground" },
  limited: { label: "Limited Units", className: "bg-warning text-warning-foreground" },
  "sold-out": { label: "Sold Out", className: "bg-muted text-muted-foreground" },
};

const PropertyCard = ({ image, name, location, type, price, beds, baths, area, status = "available", className }: PropertyCardProps) => {
  return (
    <div className={cn("group bg-card rounded-xl overflow-hidden shadow-md card-hover border border-border", className)}>
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={statusConfig[status].className}>{statusConfig[status].label}</Badge>
          <Badge
            variant="secondary"
            className="bg-foreground/80 text-background"
          >
            {type}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">{name}</h3>

        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm">{location}</span>
        </div>

        {/* Features */}
        {(beds || baths || area) && (
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
            {beds && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Bed className="w-4 h-4" />
                <span className="text-sm">{beds} Beds</span>
              </div>
            )}
            {baths && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Bath className="w-4 h-4" />
                <span className="text-sm">{baths} Baths</span>
              </div>
            )}
            {area && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Square className="w-4 h-4" />
                <span className="text-sm">{area}</span>
              </div>
            )}
          </div>
        )}

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Starting from</p>
            <p className="text-xl font-bold text-primary">{price}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="group/btn"
          >
            Learn More
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
