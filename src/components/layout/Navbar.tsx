import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, Globe, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Developments", href: "/developments" },
  // { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState("EN");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent")}>
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <img
              src="/img/digiat.png"
              alt="DiGiat Logo"
              className="h-8 w-auto md:h-10 object-contain"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "inline";
              }}
            />
            <span className={cn("text-3xl transition-colors duration-300 font-poppins", isScrolled ? "text-foreground" : "text-background")}>
              <span className="font-bold">DiGiat</span>
              <span className="font-light">Group</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn("text-sm font-medium transition-colors duration-300 hover:text-primary relative group", location.pathname === link.href ? "text-primary" : isScrolled ? "text-foreground" : "text-background")}
              >
                {link.name}
                <span className={cn("absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full", location.pathname === link.href && "w-full")} />
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-4">
            <button className={cn("p-2 rounded-full transition-colors duration-300 hover:bg-primary/10", isScrolled ? "text-foreground" : "text-background")}>
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setLanguage(language === "EN" ? "ID" : "EN")}
              className={cn("flex items-center gap-1 text-sm font-medium transition-colors duration-300 hover:text-primary", isScrolled ? "text-foreground" : "text-background")}
            >
              <Globe className="w-4 h-4" />
              {language}
              <ChevronDown className="w-3 h-3" />
            </button>

            <Button
              variant="default"
              size="sm"
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn("lg:hidden p-2 rounded-lg transition-colors duration-300", isScrolled ? "text-foreground" : "text-background")}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={cn("lg:hidden fixed inset-0 top-20 bg-background z-40 transition-transform duration-300", isOpen ? "translate-x-0" : "translate-x-full")}>
        <div className="container-custom py-8">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn("text-lg font-medium py-3 border-b border-border transition-colors duration-300 hover:text-primary", location.pathname === link.href ? "text-primary" : "text-foreground")}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={() => setLanguage(language === "EN" ? "ID" : "EN")}
                className="flex items-center gap-2 text-foreground"
              >
                <Globe className="w-5 h-5" />
                {language === "EN" ? "English" : "Indonesia"}
              </button>
            </div>
            <Button
              variant="default"
              size="lg"
              className="mt-4"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
