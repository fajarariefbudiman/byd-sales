import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, ChevronLeft, ChevronRight, X, Maximize2, Bed, Bath, Car, Ruler, CheckCircle, Phone, Mail, Calendar, Home, Building2, TreePine, Waves, Dumbbell, Shield, Coffee, Wifi } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useToast } from "../hooks/use-toast";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const images = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
];

const features = ["Smart Home System", "Marble Flooring", "High Ceilings", "Floor-to-Ceiling Windows", "Private Garden", "Rooftop Terrace", "Wine Cellar", "Home Theater Room"];

const amenities = [
  { icon: Waves, name: "Swimming Pool" },
  { icon: Dumbbell, name: "Fitness Center" },
  { icon: Shield, name: "24/7 Security" },
  { icon: TreePine, name: "Landscaped Gardens" },
  { icon: Car, name: "Covered Parking" },
  { icon: Coffee, name: "Clubhouse" },
  { icon: Wifi, name: "High-Speed Internet" },
  { icon: Building2, name: "Business Center" },
];

const floorPlans = [
  { name: "Type A - 2BR", size: "85 sqm", price: "From IDR 1.2B", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600" },
  { name: "Type B - 3BR", size: "120 sqm", price: "From IDR 1.8B", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600" },
  { name: "Type C - 4BR", size: "180 sqm", price: "From IDR 2.5B", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600" },
];

const DevelopmentDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent!",
      description: "Our team will contact you shortly.",
    });
    setInquiryForm({ name: "", email: "", phone: "", message: "" });
  };

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Development Detail</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              to="/"
              className="hover:text-primary"
            >
              Home
            </Link>
            <span>/</span>
            <Link
              to="/developments"
              className="hover:text-primary"
            >
              Developments
            </Link>
            <span>/</span>
            <span className="text-foreground">The Red Residence</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden aspect-[16/10]">
                <img
                  src={images[currentImage]}
                  alt="Property"
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 bottom-4 bg-background/80"
                  onClick={() => setLightboxOpen(true)}
                >
                  <Maximize2 className="h-5 w-5" />
                </Button>
                <div className="absolute bottom-4 left-4 bg-background/80 px-3 py-1 rounded-full text-sm">
                  {currentImage + 1} / {images.length}
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${index === currentImage ? "border-primary" : "border-transparent"}`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Title & Location */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded">Available</span>
                <span className="bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded">Residential</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">The Red Residence</h1>
              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Menteng, Central Jakarta
              </p>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Bed, label: "Bedrooms", value: "2-4" },
                { icon: Bath, label: "Bathrooms", value: "2-3" },
                { icon: Ruler, label: "Size", value: "85-180 sqm" },
                { icon: Car, label: "Parking", value: "1-2 Cars" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-muted/50 rounded-lg p-4 text-center"
                >
                  <item.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <Tabs
              defaultValue="overview"
              className="w-full"
            >
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 gap-8">
                {["Overview", "Features", "Floor Plans", "Location"].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab.toLowerCase().replace(" ", "-")}
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 pb-3"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent
                value="overview"
                className="pt-6"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4">About This Development</h3>
                <p className="text-muted-foreground mb-4">
                  The Red Residence is an exclusive residential development located in the heart of Menteng, Central Jakarta. This premium project offers a perfect blend of modern architecture and comfortable living spaces, designed for those who
                  appreciate quality and elegance.
                </p>
                <p className="text-muted-foreground mb-4">
                  With a focus on sustainability and smart living, each unit is equipped with the latest home automation systems, energy-efficient appliances, and premium finishes. The development features extensive green spaces, world-class amenities,
                  and 24/7 security.
                </p>
                <div className="bg-primary/5 rounded-lg p-4 mt-6">
                  <p className="text-sm text-muted-foreground">
                    <strong>Completion Date:</strong> Q4 2025
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    <strong>Total Units:</strong> 200 units
                  </p>
                </div>
              </TabsContent>

              <TabsContent
                value="features"
                className="pt-6"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4">Premium Features</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {amenities.map((amenity, index) => (
                    <div
                      key={index}
                      className="bg-muted/50 rounded-lg p-4 text-center"
                    >
                      <amenity.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                      <p className="text-sm text-foreground">{amenity.name}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent
                value="floor-plans"
                className="pt-6"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4">Available Floor Plans</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {floorPlans.map((plan, index) => (
                    <div
                      key={index}
                      className="bg-card rounded-lg overflow-hidden border border-border"
                    >
                      <img
                        src={plan.image}
                        alt={plan.name}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-4">
                        <h4 className="font-semibold text-foreground">{plan.name}</h4>
                        <p className="text-sm text-muted-foreground">{plan.size}</p>
                        <p className="text-primary font-semibold mt-2">{plan.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent
                value="location"
                className="pt-6"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4">Location</h3>
                <div className="bg-muted rounded-xl aspect-video flex items-center justify-center mb-4">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-12 w-12 mx-auto mb-2 text-primary" />
                    <p>Map Placeholder</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: "5 min", desc: "to Shopping Mall" },
                    { label: "10 min", desc: "to International School" },
                    { label: "15 min", desc: "to Airport" },
                    { label: "3 min", desc: "to MRT Station" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                    >
                      <Home className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                <p className="text-3xl font-bold text-primary">IDR 1.2 Billion</p>
                <p className="text-sm text-muted-foreground mt-1">Payment plans available</p>
              </div>

              {/* Inquiry Form */}
              <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
                <h3 className="font-bold text-foreground mb-4">Schedule a Viewing</h3>
                <form
                  onSubmit={handleInquirySubmit}
                  className="space-y-4"
                >
                  <Input
                    placeholder="Your Name"
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    required
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    required
                  />
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  />
                  <Textarea
                    placeholder="Your Message"
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    rows={3}
                  />
                  <Button
                    type="submit"
                    className="w-full"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Request Viewing
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="bg-muted/50 rounded-xl p-6">
                <p className="text-sm text-muted-foreground mb-3">Need help?</p>
                <a
                  href="tel:+6221555512345"
                  className="flex items-center gap-2 text-foreground hover:text-primary mb-2"
                >
                  <Phone className="h-4 w-4" />
                  +62 21 5555 1234
                </a>
                <a
                  href="mailto:sales@redproperty.id"
                  className="flex items-center gap-2 text-foreground hover:text-primary"
                >
                  <Mail className="h-4 w-4" />
                  sales@redproperty.id
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 text-white hover:bg-white/20"
            onClick={prevImage}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <img
            src={images[currentImage]}
            alt="Property"
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 text-white hover:bg-white/20"
            onClick={nextImage}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white">
            {currentImage + 1} / {images.length}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default DevelopmentDetail;
