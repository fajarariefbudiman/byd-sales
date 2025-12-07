import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Target, Eye, Heart, Award, Users, Building2, Globe } from "lucide-react";
import { Button } from "../components/ui/button";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const milestones = [
  { year: "1990", title: "Company Founded", description: "Started as a small property development firm in Jakarta", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400" },
  { year: "1998", title: "First Major Project", description: "Completed The Red Residence, our flagship development", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400" },
  { year: "2005", title: "Expansion to Bali", description: "Opened our first office in Bali, expanding our reach", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
  { year: "2010", title: "10,000 Units Milestone", description: "Delivered over 10,000 residential units across Indonesia", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400" },
  { year: "2015", title: "International Recognition", description: "Won Best Developer Award at Asia Property Awards", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { year: "2020", title: "Sustainability Initiative", description: "Launched green building program across all new developments", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400" },
  { year: "2024", title: "Smart Living Integration", description: "Pioneering smart home technology in all new projects", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400" },
];

const leaders = [
  { name: "Robert Tanaka", position: "Chief Executive Officer", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300", bio: "30+ years in property development" },
  { name: "Sarah Chen", position: "Chief Operating Officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300", bio: "Former VP at leading construction firm" },
  { name: "Michael Wijaya", position: "Chief Financial Officer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300", bio: "Expert in real estate finance" },
  { name: "Lisa Hartono", position: "Head of Design", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300", bio: "Award-winning architect" },
  { name: "David Sutanto", position: "Head of Sales", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300", bio: "15 years in luxury property sales" },
  { name: "Amanda Kusuma", position: "Head of Marketing", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300", bio: "Digital marketing specialist" },
];

const awards = [
  { year: "2024", title: "Best Residential Developer", org: "Indonesia Property Awards" },
  { year: "2023", title: "Excellence in Sustainability", org: "Green Building Council" },
  { year: "2023", title: "Best Township Development", org: "Asia Property Awards" },
  { year: "2022", title: "Customer Service Excellence", org: "Property Guru Awards" },
  { year: "2022", title: "Innovation in Design", org: "Architecture Indonesia" },
  { year: "2021", title: "Best Luxury Development", org: "World Property Awards" },
];

const AboutUs = () => {
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [leaderIndex, setLeaderIndex] = useState(0);
  const [visibleLeaders, setVisibleLeaders] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleLeaders(1);
      else if (window.innerWidth < 1024) setVisibleLeaders(2);
      else setVisibleLeaders(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextTimeline = () => setTimelineIndex((prev) => Math.min(prev + 1, milestones.length - 3));
  const prevTimeline = () => setTimelineIndex((prev) => Math.max(prev - 1, 0));
  const nextLeader = () => setLeaderIndex((prev) => Math.min(prev + 1, leaders.length - visibleLeaders));
  const prevLeader = () => setLeaderIndex((prev) => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920"
            alt="Modern architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">Building dreams and creating communities for over three decades</p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded in 1990, we have grown from a small property development firm to one of Indonesia's leading real estate developers. Our commitment to quality, innovation, and customer satisfaction has been the cornerstone of our success.
              </p>
              <p className="text-muted-foreground mb-4">With over 150 projects completed and more than 50,000 happy homeowners, we continue to shape the landscape of Indonesian real estate with sustainable, innovative developments.</p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">150+</p>
                  <p className="text-sm text-muted-foreground">Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">50K+</p>
                  <p className="text-sm text-muted-foreground">Happy Owners</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">34</p>
                  <p className="text-sm text-muted-foreground">Years</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600"
                alt="Our development"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Carousel */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Our Journey</h2>
          <div className="relative">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTimeline}
                disabled={timelineIndex === 0}
                className="shrink-0"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="overflow-hidden flex-1">
                <div
                  className="flex gap-6 transition-transform duration-500"
                  style={{ transform: `translateX(-${timelineIndex * (100 / 3)}%)` }}
                >
                  {milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className="min-w-[calc(33.333%-1rem)] bg-card rounded-lg shadow-md overflow-hidden"
                    >
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-4">
                        <span className="text-primary font-bold text-lg">{milestone.year}</span>
                        <h3 className="font-semibold text-foreground mt-1">{milestone.title}</h3>
                        <p className="text-sm text-muted-foreground mt-2">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextTimeline}
                disabled={timelineIndex >= milestones.length - 3}
                className="shrink-0"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Mission, Vision & Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">To create exceptional living spaces that enhance quality of life while delivering sustainable value to our customers, partners, and communities.</p>
            </div>
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">To be the most trusted and innovative property developer in Southeast Asia, known for excellence in design, quality, and customer satisfaction.</p>
            </div>
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Values</h3>
              <p className="text-muted-foreground">Integrity in all dealings, innovation in every project, and unwavering commitment to customer satisfaction and sustainable development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Carousel */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Our Leadership</h2>
          <div className="relative">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevLeader}
                disabled={leaderIndex === 0}
                className="shrink-0"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="overflow-hidden flex-1">
                <div
                  className="flex gap-6 transition-transform duration-500"
                  style={{ transform: `translateX(-${leaderIndex * (100 / visibleLeaders)}%)` }}
                >
                  {leaders.map((leader, index) => (
                    <div
                      key={index}
                      className={`min-w-[calc(${100 / visibleLeaders}%-1rem)] bg-card rounded-lg shadow-md overflow-hidden text-center`}
                      style={{ minWidth: `calc(${100 / visibleLeaders}% - 1rem)` }}
                    >
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-6">
                        <h3 className="font-bold text-lg text-foreground">{leader.name}</h3>
                        <p className="text-primary font-medium">{leader.position}</p>
                        <p className="text-sm text-muted-foreground mt-2">{leader.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextLeader}
                disabled={leaderIndex >= leaders.length - visibleLeaders}
                className="shrink-0"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Awards & Recognition</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-lg border border-border flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <span className="text-sm text-primary font-semibold">{award.year}</span>
                  <h3 className="font-bold text-foreground">{award.title}</h3>
                  <p className="text-sm text-muted-foreground">{award.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Building2 className="h-10 w-10 mx-auto mb-4 opacity-80" />
              <p className="text-4xl font-bold">150+</p>
              <p className="opacity-80">Projects Completed</p>
            </div>
            <div>
              <Users className="h-10 w-10 mx-auto mb-4 opacity-80" />
              <p className="text-4xl font-bold">50,000+</p>
              <p className="opacity-80">Happy Customers</p>
            </div>
            <div>
              <Globe className="h-10 w-10 mx-auto mb-4 opacity-80" />
              <p className="text-4xl font-bold">15</p>
              <p className="opacity-80">Cities</p>
            </div>
            <div>
              <Award className="h-10 w-10 mx-auto mb-4 opacity-80" />
              <p className="text-4xl font-bold">30+</p>
              <p className="opacity-80">Awards Won</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
