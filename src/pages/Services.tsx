import { useState } from "react";
import { Building2, Home, TrendingUp, FileText, Wrench, Shield, Phone, Mail, MapPin, CheckCircle2, ArrowRight, Users, Clock, Award, DollarSign, Briefcase, Key } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import BackToTop from "../components/common/BackToTop";
import WhatsAppButton from "../components/common/WhatsAppButton";
import { useToast } from "../hooks/use-toast";

const services = [
  {
    id: 1,
    icon: Building2,
    title: "Property Development",
    description: "End-to-end property development services from land acquisition to project completion.",
    features: ["Site selection and feasibility studies", "Architectural design and planning", "Construction management", "Quality control and assurance", "Sustainable building practices"],
    color: "bg-blue-500",
  },
  {
    id: 2,
    icon: Home,
    title: "Property Sales",
    description: "Expert assistance in buying and selling residential and commercial properties.",
    features: ["Property valuation and pricing", "Marketing and listing services", "Buyer matching and negotiation", "Legal documentation support", "Post-sale assistance"],
    color: "bg-emerald-500",
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Investment Consulting",
    description: "Strategic property investment advice to maximize your portfolio returns.",
    features: ["Market analysis and research", "Investment strategy development", "Portfolio diversification", "ROI projections and analysis", "Risk assessment and mitigation"],
    color: "bg-purple-500",
  },
  {
    id: 4,
    icon: Briefcase,
    title: "Property Management",
    description: "Comprehensive property management services for landlords and investors.",
    features: ["Tenant screening and placement", "Rent collection and accounting", "Property maintenance coordination", "Regular property inspections", "Tenant relations management"],
    color: "bg-orange-500",
  },
  {
    id: 5,
    icon: FileText,
    title: "Legal & Documentation",
    description: "Complete legal support for all your property transactions and documentation needs.",
    features: ["Contract drafting and review", "Title verification and clearance", "Registration and transfer services", "Tax advisory and compliance", "Dispute resolution support"],
    color: "bg-red-500",
  },
  {
    id: 6,
    icon: Wrench,
    title: "Renovation & Interior",
    description: "Professional renovation and interior design services to transform your property.",
    features: ["Space planning and design", "Material selection and sourcing", "Project management", "Quality craftmanship", "Turnkey solutions"],
    color: "bg-cyan-500",
  },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "20+ Years Experience",
    description: "Decades of expertise in Indonesian property market",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Certified professionals dedicated to your success",
  },
  {
    icon: Shield,
    title: "Trusted Partner",
    description: "Transparent processes and ethical business practices",
  },
  {
    icon: DollarSign,
    title: "Best Value",
    description: "Competitive pricing without compromising quality",
  },
];

const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "We discuss your needs, goals, and preferences to understand your requirements.",
  },
  {
    step: "02",
    title: "Strategy Development",
    description: "Our team creates a customized plan tailored to your specific situation.",
  },
  {
    step: "03",
    title: "Implementation",
    description: "We execute the plan with precision, keeping you informed every step of the way.",
  },
  {
    step: "04",
    title: "Ongoing Support",
    description: "Continuous assistance and support even after project completion.",
  },
];

const Services = () => {
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleServiceChange = (value: string) => {
    setFormData({
      ...formData,
      service: value,
    });
    setSelectedService(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Request Submitted!",
      description: "Our team will contact you within 24 hours.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
    setSelectedService("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920"
            alt="Contact us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Services</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section
        id="services-grid"
        className="section-padding"
      >
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg">Comprehensive solutions tailored to your property needs, backed by expertise and commitment to excellence.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card
                key={service.id}
                className="group hover:shadow-xl transition-all duration-300 border-border overflow-hidden"
              >
                <div className="p-8">
                  <div className={`${service.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-card-foreground mb-3">{service.title}</h3>

                  <p className="text-muted-foreground mb-6">{service.description}</p>

                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
                    onClick={() => {
                      setSelectedService(service.title);
                      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg">Trusted by thousands of clients across Indonesia for our commitment to excellence and customer satisfaction.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="text-center group"
              >
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <item.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-bold text-lg text-card-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Process</h2>
            <p className="text-muted-foreground text-lg">A streamlined approach designed to deliver exceptional results while ensuring transparency and efficiency.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, idx) => (
              <div
                key={idx}
                className="relative"
              >
                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow h-full">
                  <div className="text-6xl font-bold text-primary/10 mb-4">{item.step}</div>
                  <h3 className="font-bold text-lg text-card-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
                {idx < process.length - 1 && <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600" />
        </div>
        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-background mb-4">Ready to Get Started?</h2>
            <p className="text-background/80 text-lg mb-8">Let's discuss how we can help you achieve your property goals. Our team is ready to provide personalized solutions.</p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="section-padding"
      >
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Request a Service</h2>
              <p className="text-muted-foreground text-lg">Fill out the form below and our team will get back to you within 24 hours.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-6">
                <Card className="p-6 border-border">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground mb-1">Phone</h4>
                      <p className="text-sm text-muted-foreground">+62 21 1234 5678</p>
                      <p className="text-sm text-muted-foreground">+62 812 3456 7890</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground mb-1">Email</h4>
                      <p className="text-sm text-muted-foreground">info@realestate.com</p>
                      <p className="text-sm text-muted-foreground">support@realestate.com</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground mb-1">Office</h4>
                      <p className="text-sm text-muted-foreground">
                        Jl. Sudirman No. 123
                        <br />
                        Jakarta Selatan 12190
                        <br />
                        Indonesia
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border bg-primary/5">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground mb-1">Business Hours</h4>
                      <p className="text-sm text-muted-foreground">
                        Mon - Fri: 9:00 AM - 6:00 PM
                        <br />
                        Sat: 9:00 AM - 2:00 PM
                        <br />
                        Sun: Closed
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <Card className="p-8 border-border">
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <Label
                          htmlFor="name"
                          className="text-sm font-medium mb-2 block"
                        >
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="email"
                          className="text-sm font-medium mb-2 block"
                        >
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <Label
                          htmlFor="phone"
                          className="text-sm font-medium mb-2 block"
                        >
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          placeholder="+62 812 3456 7890"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="service"
                          className="text-sm font-medium mb-2 block"
                        >
                          Service Needed *
                        </Label>
                        <Select
                          value={formData.service}
                          onValueChange={handleServiceChange}
                        >
                          <SelectTrigger id="service">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem
                                key={service.id}
                                value={service.title}
                              >
                                {service.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="text-sm font-medium mb-2 block"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your requirements..."
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                    >
                      Submit Request
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default Services;
