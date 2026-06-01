import { Link } from "react-router-dom";
import { ArrowRight, Hotel, Palmtree, Home, Stethoscope, Briefcase, Building2, GraduationCap, Mountain, Star, CheckCircle } from "lucide-react";
import heroImg from "@/assets/hero-luxury-suite.jpg";
import linenImg from "@/assets/brand-linen.jpg";
import amenitiesImg from "@/assets/brand-amenities.jpg";

const industries = [
  {
    icon: Hotel,
    label: "Hotels",
    desc: "Complete hospitality supply solutions for luxury and boutique hotels.",
    solutions: ["Guest Room Linen", "Bath Amenities", "Housekeeping Supplies", "Custom Branding"],
    image: heroImg,
  },
  {
    icon: Palmtree,
    label: "Resorts",
    desc: "Premium supplies tailored for resort operations and guest experiences.",
    solutions: ["Pool Towels", "Spa Amenities", "Beachside Linen", "Dining Linen"],
    image: linenImg,
  },
  {
    icon: Home,
    label: "Luxury Villas",
    desc: "Curated hospitality solutions for premium villa and apartment stays.",
    solutions: ["Premium Linen", "Welcome Kits", "Bath Essentials", "Custom Amenities"],
    image: amenitiesImg,
  },
  {
    icon: Stethoscope,
    label: "Hospitals",
    desc: "Medical-grade textile and hygiene solutions for healthcare facilities.",
    solutions: ["Hospital Linen", "Patient Wear", "Disinfectants", "Sanitary Supplies"],
    image: heroImg,
  },
  {
    icon: Building2,
    label: "Serviced Apartments",
    desc: "Scalable supply solutions for serviced apartment operations.",
    solutions: ["Starter Kits", "Linen Sets", "Cleaning Supplies", "Branded Amenities"],
    image: linenImg,
  },
  {
    icon: GraduationCap,
    label: "Institutions",
    desc: "Bulk supply solutions for educational and institutional facilities.",
    solutions: ["Dormitory Linen", "Dining Supplies", "Cleaning Chemicals", "Bulk Orders"],
    image: amenitiesImg,
  },
  {
    icon: Briefcase,
    label: "Corporate Stays",
    desc: "Professional hospitality solutions for corporate guest houses.",
    solutions: ["Executive Linen", "Meeting Supplies", "Refreshment Kits", "Branded Items"],
    image: heroImg,
  },
  {
    icon: Mountain,
    label: "Wellness Retreats",
    desc: "Eco-friendly and premium solutions for wellness properties.",
    solutions: ["Organic Linen", "Natural Amenities", "Eco Cleaning", "Spa Textiles"],
    image: linenImg,
  },
];

export default function Industries() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Industries" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              Industries
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Serving Every <br />
              <span className="italic text-primary-soft">Hospitality Segment</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              Tailored supply solutions for diverse hospitality operations — from luxury hotels to healthcare institutions.
            </p>
          </div>
        </div>
      </section>

      {/* ════════ INDUSTRIES GRID ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, i) => (
              <div key={industry.label} className="card-premium overflow-hidden group" style={{ animation: `fade-up .8s ${i * 0.06}s both` }}>
                <div className="relative h-40 overflow-hidden">
                  <img src={industry.image} alt={industry.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <industry.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl">{industry.label}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{industry.desc}</p>
                  <div className="mt-4 space-y-1.5">
                    {industry.solutions.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-xs text-foreground/70">
                        <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group">
                    Get Solutions <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA ════════ */}
      <section className="relative overflow-hidden gradient-dark py-24 md:py-32 text-white text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <h2 className="text-balance text-4xl md:text-5xl">
            Custom Solutions for <span className="italic text-primary-soft">Your Industry</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Tell us about your operation and we'll design the perfect supply solution.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="pill-btn bg-white text-primary-deep hover:bg-white/90 px-8 py-3.5">
              Talk to Our Experts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}