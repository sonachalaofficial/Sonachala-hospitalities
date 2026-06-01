import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle, Star, Package, Droplets, Scissors, Gem, Leaf } from "lucide-react";
import amenitiesImg from "@/assets/brand-amenities.jpg";
import linenImg from "@/assets/brand-linen.jpg";

const categories = [
  {
    title: "Bath Amenities",
    icon: Droplets,
    items: ["Premium Shampoo", "Conditioner", "Shower Gel", "Body Lotion", "Bath Salts", "Soap Bars"],
    desc: "Luxury bath products with premium formulations and elegant packaging.",
  },
  {
    title: "Welcome Kits",
    icon: Package,
    items: ["Vanity Kits", "Dental Kits", "Shaving Kits", "Sewing Kits", "Shoe Mitts", "Stationery"],
    desc: "Complete welcome amenities that leave a lasting impression on guests.",
  },
  {
    title: "Premium Accessories",
    icon: Gem,
    items: ["Bath Slippers", "Bathrobes", "Dressing Gowns", "Laundry Bags", "Do Not Disturb Signs", "Tissue Boxes"],
    desc: "High-quality room accessories that complement the luxury experience.",
  },
  {
    title: "Eco Collection",
    icon: Leaf,
    items: ["Biodegradable Bottles", "Refillable Dispensers", "Organic Soaps", "Bamboo Tools", "Recycled Packaging"],
    desc: "Sustainable amenity options for eco-conscious hospitality brands.",
  },
];

export default function Amenities() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={amenitiesImg} alt="Amenities" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              Guest Amenities
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Luxury Guest <br />
              <span className="italic text-primary-soft">Amenities Collection</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              Premium bathroom amenities, welcome kits, and guest essentials designed to elevate
              the hospitality experience at every touchpoint.
            </p>
          </div>
        </div>
      </section>

      {/* ════════ CATEGORIES ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((cat, i) => (
              <div key={cat.title} className="card-premium p-8 md:p-10" style={{ animation: `fade-up .8s ${i * 0.1}s both` }}>
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-emerald text-primary-foreground">
                    <cat.icon className="h-6 w-6" />
                  </div>
                  <span className="text-6xl font-display text-primary-soft/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl md:text-3xl">{cat.title}</h3>
                <p className="mt-3 text-muted-foreground">{cat.desc}</p>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {cat.items.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CUSTOM BRANDING ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Custom Branding</span>
              <h2 className="mt-4 text-balance text-4xl md:text-5xl leading-tight">
                Make It <span className="italic text-primary">Yours</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Every amenity can be customized with your brand identity — from labels and packaging
                to formulations and scent profiles. We help you create a unique guest experience
                that reflects your property's personality.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Custom logo and label design",
                  "Branded packaging options",
                  "Custom fragrance formulations",
                  "Eco-friendly packaging choices",
                  "Bulk and retail sizes available",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 pill-btn gradient-emerald text-primary-foreground">
                Start Your Branding Project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -right-6 -bottom-6 h-48 w-48 rounded-3xl gradient-emerald opacity-15 blur-3xl" />
              <img src={linenImg} alt="Custom branding" className="rounded-3xl shadow-[var(--shadow-luxe)] w-full h-[500px] object-cover" />
              <div className="glass absolute -top-6 -left-6 rounded-2xl p-4">
                <Star className="h-6 w-6 text-primary" />
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Your Brand</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section className="relative overflow-hidden gradient-dark py-24 md:py-32 text-white text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <Sparkles className="mx-auto h-8 w-8 text-primary-soft" />
          <h2 className="mt-6 text-balance text-4xl md:text-5xl">
            Request Amenity Samples
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Experience our quality firsthand. Request product samples for your property evaluation.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Request Samples <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}