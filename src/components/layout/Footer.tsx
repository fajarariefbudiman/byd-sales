import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin, Youtube, MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/img/digiat.png"
                alt="DiGiat Logo"
                className="h-8 w-auto md:h-10 object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "inline";
                }}
              />
              <span className="text-3xl transition-colors duration-300 font-poppins">
                <span className="font-bold">DiGiat</span>
                <span className="font-light">Group</span>
              </span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6">Building the future of living, where every space enhances life. We are committed to creating exceptional developments that inspire and elevate communities.</p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["About Us", "Our Developments", "Portfolio", "Services", "Careers", "News & Updates"].map((link) => (
                <li key={link}>
                  <Link
                    to="#"
                    className="text-background/70 text-sm transition-colors duration-300 hover:text-primary"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developments */}
          <div>
            <h4 className="font-bold text-lg mb-6">Developments</h4>
            <ul className="space-y-3">
              {["The Red Residence", "Crimson Heights Tower", "Ruby Valley Estate", "Scarlet Park Homes", "Imperial Grand Living"].map((project) => (
                <li key={project}>
                  <Link
                    to="#"
                    className="text-background/70 text-sm transition-colors duration-300 hover:text-primary"
                  >
                    {project}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-background/70 text-sm">Jl. Sudirman No. 123, Jakarta Pusat, Indonesia 10220</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-background/70 text-sm">+62 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-background/70 text-sm">digiat@test.com</span>
              </li>
            </ul>

            <h5 className="font-semibold mb-4">Newsletter</h5>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button
                variant="default"
                size="icon"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-sm">© {currentYear}DiGiat. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
                <Link
                  key={link}
                  to="#"
                  className="text-background/50 text-sm transition-colors duration-300 hover:text-primary"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
