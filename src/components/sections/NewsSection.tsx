import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Calendar, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { cn } from "../../lib/utils";

const news = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    category: "Company News",
    date: "December 1, 2024",
    title: "RedEstate Launches New Sustainable Housing Initiative",
    excerpt:
      "Our commitment to green building practices takes a major step forward with our new eco-friendly development standards.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    category: "Projects",
    date: "November 28, 2024",
    title: "Crimson Heights Tower Reaches Topping Off Milestone",
    excerpt:
      "We celebrate a significant construction milestone as our flagship tower in BSD City reaches its full height.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    category: "Awards",
    date: "November 20, 2024",
    title: "RedEstate Wins Best Developer Award 2024",
    excerpt:
      "We are honored to receive the prestigious Best Property Developer award at the Indonesia Property Awards.",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    category: "Events",
    date: "November 15, 2024",
    title: "Open House Event: Ruby Valley Estate",
    excerpt:
      "Join us for an exclusive open house event to experience our newest luxury development in person.",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    category: "Community",
    date: "November 10, 2024",
    title: "Building Communities: Our CSR Programs",
    excerpt:
      "Discover how RedEstate is making a positive impact in communities through our corporate social responsibility initiatives.",
  },
];

const NewsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });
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
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Latest News
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2">
              News & Updates
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Stay informed about our latest developments, events, and company news.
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
          <div className="flex gap-6">
            {news.map((item) => (
              <div
                key={item.id}
                className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <article className="group bg-card rounded-xl overflow-hidden shadow-md border border-border card-hover">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                        {item.category}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                        <Calendar className="w-4 h-4" />
                        {item.date}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-card-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {item.excerpt}
                    </p>
                    <Button variant="ghost" size="sm" className="text-primary p-0 group/btn">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </article>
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

export default NewsSection;
