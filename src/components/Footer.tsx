import { Mail, Clock } from "lucide-react";
import logo from "@/assets/digitallift-logo.png";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const footerLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <img src={logo} alt="DigitalLift" className="h-10 w-auto mb-4" />
            <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-4">
              Helping small businesses thrive in the digital world through professional websites 
              and effective digital marketing.
            </p>
            <SocialLinks size="sm" />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-secondary-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#website-form"
                  onClick={(e) => { e.preventDefault(); scrollToSection("#website-form"); }}
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  Website Development
                </a>
              </li>
              <li>
                <a
                  href="#marketing-form"
                  onClick={(e) => { e.preventDefault(); scrollToSection("#marketing-form"); }}
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  Digital Marketing
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => { e.preventDefault(); scrollToSection("#services"); }}
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  Social Media Management
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="text-primary flex-shrink-0 mt-1" size={18} />
                <a 
                  href="mailto:digitallift11@gmail.com" 
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  digitallift11@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-primary flex-shrink-0 mt-1" size={18} />
                <div className="text-secondary-foreground/80">
                  <p>Weekdays: 4:30pm - 10pm</p>
                  <p>Weekends: 9am - 8pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-secondary-foreground/20 text-center">
          <p className="text-secondary-foreground/60 text-sm">
            © {currentYear} DigitalLift. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
