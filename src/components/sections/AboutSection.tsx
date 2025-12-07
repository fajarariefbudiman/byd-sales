import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { ArrowRight, Building, Users, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Building, value: 150, suffix: "+", label: "Projects Completed" },
  { icon: Users, value: 50000, suffix: "+", label: "Happy Residents" },
  { icon: Award, value: 25, suffix: "", label: "Years Experience" },
  { icon: TrendingUp, value: 98, suffix: "%", label: "Customer Satisfaction" },
];

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts(stats.map((stat) => Math.floor(stat.value * easeOut)));

      if (step >= steps) {
        setCounts(stats.map((stat) => stat.value));
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt="Modern building architecture"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg max-w-[200px]">
              <p className="text-4xl font-bold">25+</p>
              <p className="text-sm opacity-90">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
              Creating Exceptional Living Spaces Since 1999
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              RedEstate is a leading property developer committed to building 
              world-class residential and commercial developments. With over two 
              decades of experience, we have transformed landscapes and created 
              thriving communities across Indonesia.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our commitment to quality, innovation, and sustainability has earned 
              us the trust of thousands of families and businesses. We don't just 
              build properties; we create homes where memories are made.
            </p>

            <Button variant="default" size="lg" className="group">
              Learn More About Us
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-border">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {counts[index].toLocaleString()}
                {stat.suffix}
              </p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
