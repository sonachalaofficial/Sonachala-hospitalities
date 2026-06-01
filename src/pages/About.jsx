import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  Leaf,
  Factory,
  Headphones,
  CheckCircle,
  Building2,
  Users,
  Target,
  Eye,
  Star,
  Quote,
} from "lucide-react";
import Counter from "@/components/site/Counter.jsx";
import aboutImg from "@/assets/about-collage.jpg";
import linenImg from "@/assets/brand-linen.jpg";

export default function About() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutImg} alt="About Sonachala" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              About Sonachala
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              India's Most Trusted <br />
              <span className="italic text-primary-soft">Hospitality Partner</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80 leading-relaxed">
              With over a decade of expertise, Sonachala Hospitalities has been the preferred
              supplier of premium hospitality products for luxury hotels, resorts, and institutions
              across India.
            </p>
          </div>
        </div>
      </section>

      {/* ════════ COMPANY STORY ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Our Story</span>
              <h2 className="mt-4 text-balance text-4xl md:text-5xl leading-tight">
                A Decade of <span className="italic text-primary">Hospitality Excellence</span>
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to bridge the gap between luxury hospitality standards and
                  reliable supply chain solutions, Sonachala Hospitalities started its journey over
                  a decade ago. What began as a small operation has now grown into one of India's
                  most trusted hospitality supply partners.
                </p>
                <p>
                  Our commitment to quality, consistency, and customer satisfaction has earned us
                  long-term partnerships with leading hotel chains, boutique resorts, healthcare
                  institutions, and corporate hospitality providers across the country.
                </p>
                <p>
                  Today, we operate state-of-the-art manufacturing facilities, a pan-India distribution
                  network, and a dedicated team of over 100 professionals committed to elevating
                  hospitality experiences.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: Star, label: "10+ Years", desc: "Industry Expertise" },
                  { icon: Users, label: "100+", desc: "Team Members" },
                  { icon: Building2, label: "Pan India", desc: "Distribution Network" },
                  { icon: Award, label: "4000+", desc: "Happy Clients" },
                ].map((s) => (
                  <div key={s.label} className="card-premium p-5">
                    <s.icon className="h-5 w-5 text-primary" />
                    <div className="mt-2 font-display text-xl text-foreground">{s.label}</div>
                    <div className="text-sm text-muted-foreground">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -right-6 -bottom-6 h-48 w-48 rounded-3xl gradient-emerald opacity-15 blur-3xl" />
              <img src={linenImg} alt="Manufacturing facility" className="rounded-3xl shadow-[var(--shadow-luxe)] w-full h-[550px] object-cover" />
              <div className="glass absolute -top-6 -left-6 rounded-2xl p-5 max-w-[200px]">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Founded</div>
                <div className="font-display text-3xl text-primary">2015</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ VISION & MISSION ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card-premium p-10 md:p-14">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl gradient-emerald text-primary-foreground mb-6">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="font-display text-3xl text-foreground">Our Vision</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                To be India's most admired hospitality supply partner, setting benchmarks in
                quality, innovation, and service excellence for the global hospitality industry.
              </p>
            </div>
            <div className="card-premium p-10 md:p-14">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl gradient-emerald text-primary-foreground mb-6">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="font-display text-3xl text-foreground">Our Mission</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                To deliver premium hospitality solutions that exceed expectations through
                superior quality, sustainable practices, and unwavering commitment to our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ MANUFACTURING EXCELLENCE ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Capabilities</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Manufacturing <span className="italic text-primary">Excellence</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              State-of-the-art manufacturing infrastructure equipped to handle bulk orders
              with consistent quality.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Factory, label: "Modern Facility", desc: "Advanced manufacturing unit with latest machinery" },
              { icon: ShieldCheck, label: "Quality Control", desc: "Multi-stage quality checks for every product" },
              { icon: Truck, label: "Bulk Capacity", desc: "High-volume production with timely dispatch" },
              { icon: Leaf, label: "Eco-Processes", desc: "Sustainable manufacturing practices" },
            ].map((c, i) => (
              <div key={c.label} className="card-premium p-7 text-center" style={{ animation: `fade-up .8s ${i * 0.1}s both` }}>
                <c.icon className="mx-auto h-8 w-8 text-primary" />
                <h3 className="mt-4 font-display text-xl">{c.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/manufacturing" className="inline-flex items-center gap-2 text-sm font-medium text-primary group">
              Learn more about our infrastructure <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════ CERTIFICATIONS ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Certifications</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Standards We <span className="italic text-primary">Comply With</span>
            </h2>
          </div>
          <div className="mt-14 flex flex-wrap justify-center gap-6">
            {["ISO 9001:2015", "GMP Certified", "ISO 14001", "OHSAS 18001", "FSSAI", "Green Certified"].map((cert) => (
              <div key={cert} className="card-premium px-8 py-5 flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ WHY CHOOSE US ════════ */}
      <section className="relative overflow-hidden gradient-dark py-28 md:py-36 text-white">
        <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_70%,oklch(0.55_0.13_160/.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary-soft font-medium">Why Choose Us</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl text-white">
              Built for <span className="italic text-primary-soft">Excellence</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Premium Quality", desc: "Stringent quality checks at every stage." },
              { icon: Truck, title: "Pan India Supply", desc: "Reliable logistics across all states." },
              { icon: Award, title: "Custom Solutions", desc: "Tailored products for your brand." },
              { icon: Leaf, title: "Sustainable", desc: "Eco-friendly manufacturing processes." },
              { icon: Factory, title: "Bulk Capacity", desc: "Large-scale production capabilities." },
              { icon: Headphones, title: "24/7 Support", desc: "Dedicated client relationship team." },
            ].map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10" style={{ animation: `fade-up .8s ${i * 0.08}s both` }}>
                <f.icon className="h-8 w-8 text-primary-soft" />
                <h3 className="mt-4 font-display text-xl">{f.title}</h3>
                <p className="mt-2 text-sm text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ TEAM ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Leadership</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Meet Our <span className="italic text-primary">Team</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Driven by passion, guided by experience — our leadership team brings decades of
              hospitality industry expertise.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { name: "Rajesh Mehta", role: "Founder & CEO", bio: "20+ years in hospitality supply chain" },
              { name: "Priya Sharma", role: "Head of Operations", bio: "Ex-Hilton procurement specialist" },
              { name: "Anil Verma", role: "Quality Director", bio: "ISO certified quality management expert" },
            ].map((member, i) => (
              <div key={member.name} className="card-premium p-8 text-center" style={{ animation: `fade-up .8s ${i * 0.1}s both` }}>
                <div className="mx-auto h-24 w-24 rounded-full gradient-emerald flex items-center justify-center text-3xl font-display text-white">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-5 font-display text-xl">{member.name}</h3>
                <div className="mt-1 text-sm text-primary font-medium">{member.role}</div>
                <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section className="relative overflow-hidden gradient-dark py-24 md:py-32 text-white text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <h2 className="text-balance text-4xl md:text-5xl">
            Partner with <span className="italic text-primary-soft">India's Best</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Join 4000+ hospitality businesses that trust Sonachala for their supply needs.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Schedule a Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/manufacturing" className="pill-btn glass-dark text-white border border-white/10 px-8 py-3.5">
              Virtual Facility Tour
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}