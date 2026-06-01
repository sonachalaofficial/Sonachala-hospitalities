import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Search, Filter, Bed, SprayCan, Package, HeartPulse, ShieldCheck } from "lucide-react";
import linenImg from "@/assets/brand-linen.jpg";
import amenitiesImg from "@/assets/brand-amenities.jpg";
import cleancareImg from "@/assets/brand-cleancare.jpg";
import aboutImg from "@/assets/about-collage.jpg";
import heroImg from "@/assets/hero-luxury-suite.jpg";

const categories = [
  { id: "all", label: "All Products" },
  { id: "linen", label: "Hotel Linen" },
  { id: "amenities", label: "Guest Amenities" },
  { id: "housekeeping", label: "Housekeeping" },
  { id: "healthcare", label: "Healthcare" },
  { id: "custom", label: "Custom Solutions" },
];

const allProducts = [
  { id: 1, title: "Premium Bed Sheet Set", category: "linen", desc: "100% cotton, high thread count luxury bed sheets.", img: linenImg, specs: ["400 TC", "100% Cotton", "King/Queen", "White/Ecru"] },
  { id: 2, title: "Luxury Bath Towels", category: "linen", desc: "Premium absorbent bath towels for luxury hotels.", img: linenImg, specs: ["600 GSM", "Egyptian Cotton", "Various Sizes", "White/Beige"] },
  { id: 3, title: "Duvet Cover Collection", category: "linen", desc: "Elegant duvet covers with premium finishes.", img: linenImg, specs: ["Cotton Sateen", "Percale", "Twin-King", "White"] },
  { id: 4, title: "Shampoo & Conditioner", category: "amenities", desc: "Premium hair care amenities for guest rooms.", img: amenitiesImg, specs: ["30ml/50ml", "Sulfate-Free", "Custom Label", "Eco Bottle"] },
  { id: 5, title: "Shower Gel & Body Lotion", category: "amenities", desc: "Luxury bath amenities for premium experiences.", img: amenitiesImg, specs: ["30ml/50ml", "Natural Extracts", "Custom Branding", "Recyclable"] },
  { id: 6, title: "Vanity & Dental Kits", category: "amenities", desc: "Complete guest amenity kits for every need.", img: amenitiesImg, specs: ["Custom Kits", "Eco Packaging", "Branded", "Travel Size"] },
  { id: 7, title: "Floor Cleaning Solutions", category: "housekeeping", desc: "Industrial-grade floor cleaners for all surfaces.", img: cleancareImg, specs: ["Concentrated", "5L/20L", "Multi-Surface", "Eco"] },
  { id: 8, title: "Disinfectants & Sanitizers", category: "housekeeping", desc: "Professional hygiene solutions for hospitality.", img: cleancareImg, specs: ["Alcohol-Based", "Surface Safe", "Bulk Supply", "Certified"] },
  { id: 9, title: "Laundry Chemicals", category: "housekeeping", desc: "Complete laundry care solutions for commercial use.", img: cleancareImg, specs: ["Detergent", "Softener", "Stain Remover", "Bulk"] },
  { id: 10, title: "Hospital Bed Sheets", category: "healthcare", desc: "Medical-grade linen for healthcare institutions.", img: aboutImg, specs: ["Anti-Bacterial", "Wrinkle-Free", "White", "All Sizes"] },
  { id: 11, title: "Patient Wear & Gowns", category: "healthcare", desc: "Comfortable hospital apparel and patient wear.", img: aboutImg, specs: ["Cotton", "Easy Care", "Various Sizes", "Unisex"] },
  { id: 12, title: "Custom Hospitality Products", category: "custom", desc: "Tailored solutions for your brand requirements.", img: heroImg, specs: ["Your Brand", "Your Specs", "Bulk/Retail", "Pan-India"] },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = activeCategory === "all" ? allProducts : allProducts.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Products" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              Products
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Premium Hospitality <br />
              <span className="italic text-primary-soft">Product Range</span>
            </h1>
          </div>
        </div>
      </section>

      {/* ════════ CATEGORY FILTER ════════ */}
      <section className="py-12 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "gradient-emerald text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-card border border-border/60 text-foreground/70 hover:border-primary/30 hover:text-primary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ PRODUCT GRID ════════ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, i) => (
              <div key={product.id} className="card-premium overflow-hidden" style={{ animation: `fade-up .8s ${i * 0.06}s both` }}>
                <div className="relative h-52 overflow-hidden">
                  <img src={product.img} alt={product.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider text-primary font-semibold">
                    {product.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-foreground">{product.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{product.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.specs.map((s) => (
                      <span key={s} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground font-medium">{s}</span>
                    ))}
                  </div>
                  <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary group">
                    Enquire Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ BULK CTA ════════ */}
      <section className="relative overflow-hidden gradient-dark py-24 md:py-32 text-white text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <ShieldCheck className="mx-auto h-10 w-10 text-primary-soft" />
          <h2 className="mt-6 text-balance text-4xl md:text-5xl">
            Need Bulk Manufacturing?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            We handle large-scale orders with consistent quality, competitive pricing, and timely delivery.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Get Bulk Pricing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/manufacturing" className="pill-btn glass-dark text-white border border-white/10 px-8 py-3.5">
              View Manufacturing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}