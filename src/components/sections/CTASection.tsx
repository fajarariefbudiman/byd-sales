import { Button } from "../ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding bg-primary">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl">
              Let our experts guide you through our exceptional developments and 
              find the perfect space for your lifestyle.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              size="lg"
              className="group p-7"
            >
              Schedule a Visit
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary-foreground/30 hover:bg-primary-foreground hover:text-primary p-7"
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
