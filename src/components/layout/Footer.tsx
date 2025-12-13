import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-tight">
                Luxe<span className="text-gold">Home</span>
              </span>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              Transforming spaces into elegant sanctuaries. Premium home
              furnishings crafted for modern living.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="text-secondary-foreground/60 hover:text-gold transition-colors duration-200"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-secondary-foreground/60 hover:text-gold transition-colors duration-200"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-secondary-foreground/60 hover:text-gold transition-colors duration-200"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["About", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-secondary-foreground/70 hover:text-gold transition-colors duration-200 text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Products</h4>
            <ul className="space-y-3">
              {[
                { name: "Curtains & Blinds", href: "/curtains-blinds" },
                { name: "Sofas", href: "/sofas" },
                { name: "Mattress", href: "/mattress" },
                { name: "Accessories", href: "/accessories" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-secondary-foreground/70 hover:text-gold transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span className="text-secondary-foreground/70 text-sm">
                  University road, Idimuzhikal, Chelembra, Malappuram district
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <a
                  href="tel:+91 7736953532"
                  className="text-secondary-foreground/70 hover:text-gold transition-colors duration-200 text-sm"
                >
                  +91 7736953532
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold shrink-0" />
                <a
                  href="mailto:infabhomedecor@gmail.com"
                  className="text-secondary-foreground/70 hover:text-gold transition-colors duration-200 text-sm"
                >
                  infabhomedecor@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8">
          <p className="text-center text-secondary-foreground/50 text-sm">
            © {new Date().getFullYear()} Infab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
