import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyCard from "../cards/PropertyCard";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    name: "The Red Residence",
    location: "Jakarta Selatan",
    type: "Apartment",
    price: "IDR 2.5B",
    beds: 3,
    baths: 2,
    area: "150 m²",
    status: "available" as const,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    name: "Crimson Heights Tower",
    location: "BSD City, Tangerang",
    type: "Tower",
    price: "IDR 1.8B",
    beds: 2,
    baths: 2,
    area: "95 m²",
    status: "limited" as const,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    name: "Ruby Valley Estate",
    location: "Bali",
    type: "Villa",
    price: "IDR 5.2B",
    beds: 4,
    baths: 3,
    area: "350 m²",
    status: "available" as const,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    name: "Scarlet Park Homes",
    location: "Surabaya",
    type: "House",
    price: "IDR 3.1B",
    beds: 4,
    baths: 3,
    area: "220 m²",
    status: "available" as const,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    name: "Imperial Grand Living",
    location: "Bandung",
    type: "Apartment",
    price: "IDR 1.5B",
    beds: 2,
    baths: 1,
    area: "85 m²",
    status: "limited" as const,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    name: "Garnet Bay Residences",
    location: "Jakarta Utara",
    type: "Apartment",
    price: "IDR 4.2B",
    beds: 3,
    baths: 2,
    area: "180 m²",
    status: "available" as const,
  },
];

const FeaturedDevelopments = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Featured Properties
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2">
              Our Premium Developments
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Discover exceptional living spaces designed with precision and built for generations.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {properties.map((property) => (
              <div
                key={property.id}
                className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-4"
              >
                <PropertyCard {...property} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                index === selectedIndex
                  ? "bg-primary w-8"
                  : "bg-border hover:bg-muted-foreground"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDevelopments;
