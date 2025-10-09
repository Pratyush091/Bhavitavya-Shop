import { Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { useApp } from "../contexts/AppContext";

export function Footer() {
  const { setCurrentPage } = useApp();
  
  const socialLinks = [
    {
      icon: Instagram,
      href: "#",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "#",
      label: "YouTube",
    },
    {
      icon: Mail,
      href: "mailto:contact@bhavitavyakala.com",
      label: "Email",
    },
  ];

  const quickLinks = [
    { name: "Home", page: "home" },
    { name: "Gallery", page: "shop" },
    { name: "Portfolio", page: "portfolio" },
    { name: "Contact", page: "contact" },
  ];

  const artCategories = [
    { name: "Deity Art", href: "#" },
    { name: "Mythology", href: "#" },
    { name: "Portraits", href: "#" },
    { name: "Original Paintings", href: "#" },
    { name: "Prints", href: "#" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif">Bhavitavya Kala</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Where contemporary artistry meets ancient wisdom. 
              Discover divine inspiration through figurative and mythological art.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="hover:bg-primary-foreground/10"
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => setCurrentPage(link.page)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Art Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Art Categories</h4>
            <ul className="space-y-2">
              {artCategories.map((category, index) => (
                <li key={index}>
                  <a
                    href={category.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  contact@bhavitavyakala.com
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  +91 98765 43210
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Mumbai, India
                </span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 Bhavitavya Kala. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a
              href="#"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
            >
              Shipping Info
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}