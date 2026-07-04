import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import navlogo from "../../assets/images/logo.png";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Brands", path: "/brands" },
  { label: "Products", path: "/products" },
  { label: "Industries", path: "/industries" },
  { label: "Amenities", path: "/amenities" },
  { label: "Infrastructure", path: "/manufacturing" },
  { label: "Contact", path: "/contact" },
];

const productLinks = [
  { label: "Hotel Linen", path: "/products" },
  { label: "Guest Amenities", path: "/amenities" },
  { label: "Housekeeping", path: "/products" },
  { label: "Healthcare Textile", path: "/products" },
  { label: "Custom Solutions", path: "/products" },
];

export default function Footer() {
  return (
    <footer className="bg-[oklch(0.10_0.025_165)] pt-20 pb-8 text-white/80">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src={navlogo}
                alt="Sonachala Square"
                className="h-auto w-16 rounded-xl"
              />
              <span className="font-bold" style={{ color: "#228161", fontSize: "1rem" }}>
                Sonachala <br/>Hospitalities
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm text-white/50 leading-relaxed">
              A leading hospitality supplier specializing in luxury hotel linens,
              premium guest amenities, professional housekeeping products and
              customized hospitality solutions for premium properties across India.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Facebook, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label="social"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-[0.15em]">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.path}
                    className="text-sm text-white/50 transition-colors duration-200 hover:text-primary-soft"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-[0.15em]">Products</h4>
            <ul className="mt-5 space-y-3">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.path}
                    className="text-sm text-white/50 transition-colors duration-200 hover:text-primary-soft"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white text-sm uppercase tracking-[0.15em]">Contact</h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                <span className="text-white/50">+91 00000 00000</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                <a href="mailto:hello@sonachala.com" className="text-white/50 hover:text-primary-soft transition-colors">
                  hello@sonachala.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                <span className="text-white/50">Head Office, India · Branches Pan-India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/5 pt-8 text-center text-xs text-white/30">
          <p>© {new Date().getFullYear()} Sonachala Hospitalities. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}