import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import amenitiesImg from "@/assets/brand-amenities.jpg";
import linenImg from "@/assets/brand-linen.jpg";
import cleancareImg from "@/assets/brand-cleancare.jpg";

const brands = [
  {
    id: "amenities",
    name: "Sonachala Amenities",
    tagline: "Luxury Guest Amenities for Premium Properties",
    img: amenitiesImg,
    desc: "Premium guest amenities crafted to elevate the guest experience at luxury hotels, resorts, and boutique properties.",
    features: [
      "Premium eco-friendly packaging",
      "Custom branding and logo options",
      "Travel-sized and full-sized options",
      "Hypoallergenic formulations",
      "Sustainable material sourcing",
    ],
    products: ["Shampoo", "Shower Gel", "Conditioner", "Body Lotion", "Dental Kit", "Vanity Kit", "Slippers", "Luxury Soaps"],
  },
  {
    id: "linen",
    name: "Sonachala Linen",
    tagline: "Premium Hotel Linen for Uncompromising Comfort",
    img: linenImg,
    desc: "Luxury hotel linen manufactured from premium-quality fabrics for superior comfort and durability.",
    features: [
      "100% premium cotton",
      "High thread count fabrics",
      "Wrinkle-resistant finishes",
      "Commercial laundry durable",
      "Custom sizes and embroidery",
    ],
    products: ["Bed Sheets", "Pillow Covers", "Duvet Covers", "Bath Towels", "Hand Towels", "Bath Mats", "Bathrobes", "Hospital Linen"],
  },
  {
    id: "cleancare",
    name: "Sonachala Cleancare",
    tagline: "Professional Housekeeping & Hygiene Solutions",
    img: cleancareImg,
    desc: "Professional housekeeping and hygiene solutions designed for hospitality and healthcare operations.",
    features: [
      "Industrial-grade formulations",
      "Safe for all surfaces",
      "Eco-friendly ingredients",
      "Concentrated for bulk use",
      "Compliant with safety standards",
    ],
    products: ["Floor Cleaners", "Glass Cleaners", "Toilet Cleaners", "Disinfectants", "Surface Sanitizers", "Laundry Chemicals", "Air Fresheners"],
  },
];

export default function Brands() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={linenImg} alt="Our Brands" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              Our Brands
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Three Brands. One <br />
              <span className="italic text-primary-soft">Standard of Excellence</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              Specialized divisions delivering premium hospitality solutions across every category.
            </p>
          </div>
        </div>
      </section>

      {/* ════════ BRAND SHOWCASE ════════ */}
      {brands.map((brand, idx) => (
        <section key={brand.id} className={`py-28 md:py-36 ${idx % 2 === 1 ? "gradient-section-alt" : ""}`}>
          <div className="mx-auto max-w-7xl px-6">
            <div className={`grid items-center gap-16 ${idx % 2 === 1 ? "lg:grid-cols-2" : "lg:grid-cols-2"}`}>
              {/* Image */}
              <div className={`relative ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="absolute -left-6 -top-6 h-48 w-48 rounded-3xl gradient-emerald opacity-15 blur-3xl" />
                <img src={brand.img} alt={brand.name} className="rounded-3xl shadow-[var(--shadow-luxe)] w-full h-[450px] object-cover" />
                <div className={`glass absolute -bottom-6 ${idx % 2 === 1 ? "-left-6" : "-right-6"} rounded-2xl p-5`}>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Est.</div>
                  <div className="font-display text-2xl text-primary">2015</div>
                </div>
              </div>
              {/* Content */}
              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Brand {idx + 1}</span>
                <h2 className="mt-3 text-balance text-4xl md:text-5xl leading-tight">{brand.name}</h2>
                <p className="mt-2 text-lg text-primary italic">{brand.tagline}</p>
                <p className="mt-5 text-muted-foreground leading-relaxed">{brand.desc}</p>
                <div className="mt-6 space-y-3">
                  {brand.features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{f}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {brand.products.map((p) => (
                    <span key={p} className="rounded-full bg-primary-soft px-3 py-1.5 text-xs text-primary-deep font-medium">{p}</span>
                  ))}
                </div>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 pill-btn gradient-emerald text-primary-foreground">
                  Enquire About {brand.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ════════ CTA ════════ */}
      <section className="relative overflow-hidden gradient-dark py-24 md:py-32 text-white text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <Sparkles className="mx-auto h-8 w-8 text-primary-soft" />
          <h2 className="mt-6 text-balance text-4xl md:text-5xl">
            Need a Custom Brand Solution?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            We offer private labeling, custom packaging, and tailored formulations for your brand.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Start Your Brand Journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}