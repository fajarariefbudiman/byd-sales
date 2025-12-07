import { Button } from "../ui/button";
import { Shield, Heart, Lightbulb, ChevronDown } from "lucide-react";

const values = [
  { icon: Shield, label: "Integrity" },
  { icon: Heart, label: "Loyalty" },
  { icon: Lightbulb, label: "Innovation" },
];

const HeroSection = () => {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-buildings-397-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="overlay-dark" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-background mb-6 animate-fade-in">
            Building the Future of{" "}
            <span className="text-primary">Living</span>
          </h1>
          <p className="text-lg md:text-xl text-background/80 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Where every space enhances life. We create exceptional developments 
            that inspire communities and redefine modern living.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button variant="default" size="default" className="p-7">
              Explore Our Developments
            </Button>
            <Button variant="secondary" size="default" className="border-background/50 text-background hover:bg-background hover:text-foreground p-7">
              Watch Our Story
            </Button>
          </div>

          {/* Values Badges */}
          <div className="flex flex-wrap justify-center gap-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            {values.map((value, index) => (
              <div
                key={value.label}
                className="flex items-center gap-3 bg-background/10 backdrop-blur-sm rounded-full px-6 py-3 border border-background/20"
              >
                <value.icon className="w-5 h-5 text-primary" />
                <span className="text-background font-medium">{value.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-background animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default HeroSection;
