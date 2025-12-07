import { MapPin, Shield, Palette, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Prime Locations",
    description:
      "Strategic locations with excellent accessibility to major roads, public transport, and essential amenities for convenient living.",
  },
  {
    icon: Shield,
    title: "Quality Construction",
    description:
      "Built with premium materials and adhering to the highest construction standards, ensuring durability and safety for generations.",
  },
  {
    icon: Palette,
    title: "Innovative Design",
    description:
      "Modern architecture that combines aesthetics with functionality, creating spaces that inspire and enhance daily life.",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Sales Service",
    description:
      "Dedicated customer service team providing comprehensive support and maintenance assistance long after your purchase.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            The RedEstate Advantage
          </h2>
          <p className="text-muted-foreground text-lg">
            We go beyond building properties. We create communities where 
            families thrive and businesses flourish.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-xl p-8 shadow-md border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/20"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                <feature.icon className="w-8 h-8 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
