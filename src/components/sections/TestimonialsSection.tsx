import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote } from "lucide-react";
import { cn } from "../../lib/utils";

const testimonials = [
  {
    id: 1,
    name: "Budi Santoso",
    position: "Homeowner at Ruby Valley Estate",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    quote:
      "Moving to Ruby Valley Estate was the best decision for our family. The quality of construction and attention to detail exceeded our expectations. The community here is wonderful.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Wijaya",
    position: "Resident at Crimson Heights Tower",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    quote:
      "The modern amenities and strategic location make everyday life so convenient. RedEstate truly understands what modern families need. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Tanaka",
    position: "Investor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    quote:
      "As an investor, I've worked with many developers. RedEstate stands out for their professionalism, transparency, and the excellent value appreciation of their properties.",
    rating: 5,
  },
  {
    id: 4,
    name: "Dewi Kartika",
    position: "Homeowner at Scarlet Park",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    quote:
      "From the sales process to after-sales service, RedEstate has been exceptional. They truly care about their residents and maintain the property beautifully.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 6000, stopOnInteraction: false })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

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
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            What Our Residents Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Hear from the families and investors who have made RedEstate their home.
          </p>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] lg:flex-[0_0_60%] px-4"
              >
                <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border text-center">
                  {/* Quote Icon */}
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Quote className="w-8 h-8 text-primary" />
                  </div>

                  {/* Quote */}
                  <p className="text-lg md:text-xl text-card-foreground leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </p>

                  {/* Rating */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < testimonial.rating
                            ? "text-warning fill-warning"
                            : "text-muted-foreground"
                        )}
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex flex-col items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mb-4 border-4 border-primary/20"
                    />
                    <h4 className="font-bold text-card-foreground">{testimonial.name}</h4>
                    <p className="text-muted-foreground text-sm">{testimonial.position}</p>
                  </div>
                </div>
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

export default TestimonialsSection;
