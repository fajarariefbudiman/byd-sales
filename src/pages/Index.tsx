import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import FeaturedDevelopments from "../components/sections/FeaturedDevelopments";
import AboutSection from "../components/sections/AboutSection";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import VideoSection from "../components/sections/VideoSection";
import LatestProjects from "../components/sections/LatestProjects";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import PartnersSection from "../components/sections/PartnersSection";
import NewsSection from "../components/sections/NewsSection";
import CTASection from "../components/sections/CTASection";
import BackToTop from "../components/common/BackToTop";
import WhatsAppButton from "../components/common/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedDevelopments />
        <AboutSection />
        <WhyChooseUs />
        <VideoSection />
        <LatestProjects />
        <TestimonialsSection />
        <PartnersSection />
        <NewsSection />
        <CTASection />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
