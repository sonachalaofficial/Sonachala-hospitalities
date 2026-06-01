import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CheckCircle, Factory, Wrench, Truck, Leaf, Award, Users, Cog, FlaskConical, PackageCheck } from "lucide-react";
import Counter from "@/components/site/Counter.jsx";
import linenImg from "@/assets/brand-linen.jpg";
import heroImg from "@/assets/hero-luxury-suite.jpg";

export default function Manufacturing() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={linenImg} alt="Manufacturing" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              Infrastructure
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Manufacturing <br />
              <span className="italic text-primary-soft">Built for Scale</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              State-of-the-art manufacturing facilities equipped with advanced machinery, rigorous
              quality control, and a dedicated team to deliver consistency at scale.
            </p>
          </div>
        </div>
      </section>

      {/* ════════ STATS ════════ */}
      <section className="relative gradient-dark py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 text-center md:grid-cols-4">
            {[
              { n: 50000, suffix: " sq.ft", label: "Facility Size" },
              { n: 200, suffix: "+", label: "Skilled Workers" },
              { n: 50, suffix: "+", label: "Machines Installed" },
              { n: 99.5, suffix: "%", label: "Quality Rate" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-5xl text-white">
                  <Counter to={s.n} suffix={s.suffix} duration={2000} />
                </div>
                <div className="mt-2 text-sm uppercase tracking-[0.2em] text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ FACILITY OVERVIEW ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <div className="absolute -left-6 -top-6 h-48 w-48 rounded-3xl gradient-emerald opacity-15 blur-3xl" />
              <img src={heroImg} alt="Our Facility" className="rounded-3xl shadow-[var(--shadow-luxe)] w-full h-[500px] object-cover" />
            </div>
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Our Facility</span>
              <h2 className="mt-4 text-balance text-4xl md:text-5xl leading-tight">
                Built for <span className="italic text-primary">Excellence</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Our manufacturing facility spans over 50,000 square feet and is equipped with the latest
                machinery for textile processing, amenity production, and chemical formulation. We maintain
                strict quality control protocols at every stage of production.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "Dedicated Linen Unit", desc: "Cutting, stitching, finishing" },
                  { label: "Amenities Lab", desc: "Formulation & packaging" },
                  { label: "Chemical Plant", desc: "Bulk mixing & bottling" },
                  { label: "QC Laboratory", desc: "Testing & certification" },
                ].map((u) => (
                  <div key={u.label} className="card-premium p-5">
                    <div className="font-display text-sm text-foreground">{u.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{u.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ PRODUCTION PROCESS ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Process</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Our Production <span className="italic text-primary">Process</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:grid-cols-6">
            {[
              { step: "01", icon: Factory, label: "Raw Material Sourcing", desc: "Premium materials from certified suppliers" },
              { step: "02", icon: ShieldCheck, label: "Incoming QC", desc: "Material testing before production" },
              { step: "03", icon: Cog, label: "Manufacturing", desc: "Precision manufacturing processes" },
              { step: "04", icon: FlaskConical, label: "Quality Testing", desc: "Multi-stage quality verification" },
              { step: "05", icon: PackageCheck, label: "Packaging", desc: "Secure, branded packaging" },
              { step: "06", icon: Truck, label: "Dispatch", desc: "Timely pan-India delivery" },
            ].map((p, i) => (
              <div key={p.step} className="text-center" style={{ animation: `fade-up .8s ${i * 0.1}s both` }}>
                <div className="mx-auto h-16 w-16 rounded-2xl gradient-emerald flex items-center justify-center">
                  <p.icon className="h-7 w-7 text-white" />
                </div>
                <div className="mt-3 text-2xl font-display text-primary">{p.step}</div>
                <div className="mt-2 font-display text-sm text-foreground">{p.label}</div>
                <div className="mt-1 text-xs text-muted-foreground">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ QUALITY CONTROL ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Quality Control</span>
              <h2 className="mt-4 text-balance text-4xl md:text-5xl leading-tight">
                Every Product <span className="italic text-primary">Verified</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Our dedicated quality control team inspects every batch across multiple parameters
                including material strength, color fastness, chemical composition, packaging integrity,
                and hygiene standards before dispatch.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "ISO 9001:2015 certified processes",
                  "GMP compliant manufacturing",
                  "Third-party lab testing",
                  "Batch traceability system",
                  "Pre-dispatch inspection",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -right-6 -bottom-6 h-48 w-48 rounded-3xl gradient-emerald opacity-15 blur-3xl" />
              <img src={heroImg} alt="Quality control" className="rounded-3xl shadow-[var(--shadow-luxe)] w-full h-[450px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ════════ CERTIFICATIONS ════════ */}
      <section className="py-28 md:py-36 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium">Certifications</span>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Standards & <span className="italic text-primary">Compliance</span>
            </h2>
          </div>
          <div className="mt-14 flex flex-wrap justify-center gap-4">
            {["ISO 9001:2015", "GMP Certified", "ISO 14001:2015", "OHSAS 18001", "FSSAI License", "Green Certified", "MSME Registered"].map((cert) => (
              <div key={cert} className="card-premium px-6 py-4 flex items-center gap-3">
                <Award className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CAPACITY ════════ */}
      <section className="relative overflow-hidden gradient-dark py-24 md:py-32 text-white text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <Factory className="mx-auto h-10 w-10 text-primary-soft" />
          <h2 className="mt-6 text-balance text-4xl md:text-5xl">
            Ready for <span className="italic text-primary-soft">Bulk Production</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            From small boutique orders to large hotel chain requirements — our facility handles it all
            with consistent quality and timely delivery.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Discuss Your Requirements <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}