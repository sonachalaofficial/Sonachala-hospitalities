import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Truck,
  Award,
  Leaf,
  Factory,
  Headphones,
  ShieldCheck,
  Hotel,
  Building2,
  Stethoscope,
  Home as HomeIcon,
  GraduationCap,
  Briefcase,
  Mountain,
  Palmtree,
  Star,
  Bed,
  SprayCan,
  Package,
  HeartPulse,
  CheckCircle,
} from "lucide-react";
import Counter from "@/components/site/Counter.jsx";
import heroImg from "@/assets/hero-luxury-suite.jpg";
import linenImg from "@/assets/brand-linen.jpg";
import amenitiesImg from "@/assets/brand-amenities.jpg";
import cleancareImg from "@/assets/brand-cleancare.jpg";
import aboutImg from "@/assets/about-collage.jpg";

export default function Home() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Luxury hotel suite"
            className="h-full w-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 gradient-hero-overlay" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28 pb-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90 animate-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-soft" />
              Premium Hospitality Supplier · India
            </span>
            <h1 className="mt-8 text-balance text-5xl font-medium leading-[1.05] text-white md:text-7xl lg:text-8xl animate-fade-up">
              Elevating Hospitality
              <br />
              <span className="italic text-primary-soft">Experiences</span>
            </h1>
            <p className="mt-6 max-w-xl text-balance text-base text-white/80 md:text-lg leading-relaxed animate-fade-up">
              Sonachala Hospitalities delivers luxury hotel linens, premium guest
              amenities, and customized hospitality solutions for hotels, resorts,
              and institutions across India.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up">
              <Link to="/products" className="pill-btn gradient-emerald text-primary-foreground px-8 py-3.5">
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="pill-btn bg-white/90 text-primary hover:bg-white px-8 py-3.5">
                Get a Quote
              </Link>
            </div>
          </div>
          {/* Stats bar */}
          <div className="mt-16 flex flex-wrap gap-x-12 gap-y-4 animate-fade-up">
            {[
              { n: 10, suffix: "+", label: "Years Expertise" },
              { n: 4000, suffix: "+", label: "Clients Served" },
              { n: 100, suffix: "+", label: "Team Members" },
              { n: 50, suffix: "+", label: "Custom Solutions" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl text-white">
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ ABOUT PREVIEW ════════ */}
      <section className="relative py-28 md:py-36 gradient-section-alt overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <div className="absolute -left-6 -top-6 h-48 w-48 rounded-3xl gradient-emerald opacity-15 blur-3xl" />
              <img
                src={aboutImg}
                alt="About Sonachala"
                className="relative rounded-3xl object-cover shadow-[var(--shadow-luxe)] w-full h-[500px]"
              />
              <div className="glass absolute -bottom-6 -right-6 rounded-2xl p-6 md:block">
                <div className="font-display text-4xl text-primary">10+</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Years of expertise</div>
              </div>
            </div>
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">About Sonachala</span>
              <h2 className="mt-4 text-balance text-4xl leading-tight md:text-5xl">
                One Trusted Partner for Complete{" "}
                <span className="italic text-primary">Hospitality Solutions</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Sonachala Hospitalities is a trusted manufacturer and supplier of
                premium hospitality products in India. We specialize in luxury hotel
                linens, guest room amenities, healthcare textiles, housekeeping
                essentials and customized hospitality branding solutions.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Bed, title: "Luxury Hotel Linen", desc: "Premium cotton bedsheets, towels, duvet covers, bathrobes." },
                  { icon: Package, title: "Guest Amenities", desc: "Shampoo, shower gel, vanity kits, slippers and more." },
                  { icon: SprayCan, title: "Housekeeping Supplies", desc: "Cleaning chemicals, hygiene products, disinfectants." },
                  { icon: Award, title: "Custom Branding", desc: "Private label manufacturing and customized packaging." },
                ].map((c, i) => (
                  <div key={c.title} className="card-premium p-5" style={{ animation: `fade-up .8s ${i * 0.1}s both` }}>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl gradient-emerald text-primary-foreground">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div className="font-display text-lg">{c.title}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary group">
                Learn more about us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ BRANDS ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Our Brands</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Our Premium Hospitality <span className="italic text-primary">Brands</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Specialized hospitality product divisions designed for luxury properties and institutional operations.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { name: "Sonachala Amenities", img: amenitiesImg, desc: "Premium guest amenities for luxury hotels and resorts.", items: ["Shampoo", "Shower Gel", "Conditioner", "Body Lotion", "Dental Kit", "Vanity Kit", "Slippers", "Luxury Soaps"] },
              { name: "Sonachala Linen", img: linenImg, desc: "Luxury hotel linen from premium-quality fabrics.", items: ["Bed Sheets", "Pillow Covers", "Duvet Covers", "Bath Towels", "Hand Towels", "Bath Mats", "Bathrobes", "Hospital Linen"] },
              { name: "Sonachala Cleancare", img: cleancareImg, desc: "Professional housekeeping and hygiene solutions.", items: ["Floor Cleaners", "Glass Cleaners", "Toilet Cleaners", "Disinfectants", "Surface Sanitizers", "Laundry Chemicals", "Air Fresheners"] },
            ].map((b, i) => (
              <Link
                key={b.name}
                to="/brands"
                className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-luxe)] hover:border-primary/30"
                style={{ animation: `fade-up .8s ${i * 0.12}s both` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={b.img} alt={b.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-foreground">{b.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {b.items.slice(0, 4).map((it) => (
                      <span key={it} className="rounded-full bg-primary-soft px-3 py-1 text-xs text-primary-deep">{it}</span>
                    ))}
                    {b.items.length > 4 && (
                      <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">+{b.items.length - 4}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ WHY CHOOSE US ════════ */}
      <section className="relative overflow-hidden gradient-dark py-28 md:py-36 text-white">
        <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_70%_30%,oklch(0.55_0.13_160/.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary-soft font-medium">Why Choose Us</span>
            <h2 className="mt-4 text-balance text-4xl text-white md:text-5xl">
              Why Hospitality Brands <span className="italic text-primary-soft">Trust Sonachala</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Premium Quality Standards", desc: "Every product undergoes strict quality inspections." },
              { icon: Truck, title: "Pan India Supply Network", desc: "Efficient logistics for multi-property operations." },
              { icon: Award, title: "Customized Branding", desc: "Private labeling aligned with your brand identity." },
              { icon: Leaf, title: "Eco-Friendly Products", desc: "Sustainable and biodegradable solutions." },
              { icon: Factory, title: "Bulk Manufacturing", desc: "Large-scale production for hotels and institutions." },
              { icon: Headphones, title: "Dedicated Client Support", desc: "Fast response and reliable partnerships." },
            ].map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-primary/30" style={{ animation: `fade-up .8s ${i * 0.08}s both` }}>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-emerald shadow-lg shadow-primary/30">
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-xl text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ PRODUCTS ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Product Showcase</span>
              <h2 className="mt-4 text-balance text-4xl md:text-5xl">
                Explore Our Hospitality <span className="italic text-primary">Categories</span>
              </h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium text-primary group">
              View all products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Hotel Linen Collection", desc: "Luxury bedding, towels, pillow covers, duvet sets.", img: linenImg },
              { title: "Guest Room Amenities", desc: "Premium hotel toiletries and room essentials.", img: amenitiesImg },
              { title: "Housekeeping Essentials", desc: "Cleaning chemicals and hygiene products.", img: cleancareImg },
            ].map((p, i) => (
              <Link
                key={p.title}
                to="/products"
                className="group relative h-[400px] overflow-hidden rounded-3xl card-premium"
                style={{ animation: `fade-up .8s ${i * 0.1}s both` }}
              >
                <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="relative z-10 flex h-full flex-col justify-end p-7 text-white">
                  <h3 className="font-display text-2xl">{p.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{p.desc}</p>
                  <span className="mt-4 inline-flex w-fit items-center gap-2 text-sm text-primary-soft">
                    Discover <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ INDUSTRIES ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Industries We Serve</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Solutions for <span className="italic text-primary">Every Segment</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tailored hospitality supply solutions for diverse operational needs.
            </p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
            {[
              { icon: Hotel, label: "Hotels" },
              { icon: Palmtree, label: "Resorts" },
              { icon: Stethoscope, label: "Hospitals" },
              { icon: Building2, label: "Serviced Apartments" },
              { icon: HomeIcon, label: "Luxury Villas" },
              { icon: GraduationCap, label: "Institutions" },
              { icon: Briefcase, label: "Corporate Stays" },
              { icon: Mountain, label: "Wellness Retreats" },
            ].map((it, i) => (
              <Link
                key={it.label}
                to="/industries"
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[var(--shadow-card)]"
                style={{ animation: `fade-up .7s ${i * 0.06}s both` }}
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 gradient-emerald" />
                <div className="relative">
                  <it.icon className="mx-auto h-9 w-9 text-primary transition-colors duration-300 group-hover:text-white" />
                  <div className="mt-4 font-display text-lg transition-colors duration-300 group-hover:text-white">{it.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ TESTIMONIALS ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Testimonials</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              What Our <span className="italic text-primary">Clients Say</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { quote: "Excellent product quality and professional service. Their hotel linen and amenities helped improve our guest experience significantly.", author: "GM, 5★ Resort Group" },
              { quote: "Reliable bulk supply support and timely delivery across all our properties.", author: "Procurement Head, Hotel Chain" },
              { quote: "Customized branding and packaging exceeded our expectations.", author: "Operations Director, Wellness Retreat" },
            ].map((t, i) => (
              <figure key={i} className="card-premium p-8" style={{ animation: `fade-up .8s ${i * 0.12}s both` }}>
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-6 font-display text-lg leading-relaxed text-foreground">"{t.quote}"</blockquote>
                <figcaption className="mt-6 text-sm text-muted-foreground">— {t.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section className="relative overflow-hidden gradient-dark py-28 md:py-36 text-white text-center">
        <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_50%_50%,oklch(0.55_0.13_160/.4),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-6">
          <HeartPulse className="mx-auto h-10 w-10 text-primary-soft" />
          <h2 className="mt-6 text-balance text-4xl md:text-6xl">
            Ready to Elevate Your{" "}
            <span className="italic text-primary-soft">Hospitality Experience?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Partner with Sonachala for premium-quality hospitality supplies, customized branding, and reliable nationwide service.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="pill-btn glass-dark text-white border border-white/10 px-8 py-3.5">
              Request Catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}