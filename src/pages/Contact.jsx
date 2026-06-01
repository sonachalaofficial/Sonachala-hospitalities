import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle,
  Building2,
} from "lucide-react";
import aboutImg from "@/assets/about-collage.jpg";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutImg} alt="Contact" className="h-full w-full object-cover" />
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90">
              Contact
            </span>
            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Let's Elevate Your <br />
              <span className="italic text-primary-soft">Hospitality Experience</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              Get in touch with our team for inquiries, quotes, samples, or partnership discussions.
            </p>
          </div>
        </div>
      </section>

      {/* ════════ FORM + INFO ════════ */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="card-premium p-12 text-center">
                  <CheckCircle className="mx-auto h-16 w-16 text-primary" />
                  <h3 className="mt-6 font-display text-3xl text-foreground">Thank You!</h3>
                  <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                    We've received your enquiry. Our team will get back to you within 4 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 pill-btn gradient-emerald text-primary-foreground"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <div className="card-premium p-8 md:p-12">
                  <h2 className="font-display text-3xl text-foreground">Send Us a Message</h2>
                  <p className="mt-2 text-muted-foreground">
                    Fill out the form and our team will respond within 4 hours.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-foreground/80">Full Name *</label>
                        <input
                          type="text"
                          required
                          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground/80">Email *</label>
                        <input
                          type="email"
                          required
                          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-foreground/80">Phone *</label>
                        <input
                          type="tel"
                          required
                          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                          placeholder="+91 00000 00000"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground/80">Company / Property</label>
                        <input
                          type="text"
                          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                          placeholder="Company name"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground/80">I'm interested in *</label>
                      <select
                        required
                        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                      >
                        <option value="">Select a category</option>
                        <option>Hotel Linen</option>
                        <option>Guest Amenities</option>
                        <option>Housekeeping Products</option>
                        <option>Healthcare Textiles</option>
                        <option>Custom Branding</option>
                        <option>Bulk Manufacturing</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground/80">Message *</label>
                      <textarea
                        required
                        rows={4}
                        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full pill-btn gradient-emerald text-primary-foreground py-3.5"
                    >
                      <Send className="h-4 w-4" /> Send Enquiry
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card-premium p-8">
                <h3 className="font-display text-xl text-foreground">Contact Information</h3>
                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-emerald text-primary-foreground">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Phone</div>
                      <a href="tel:+910000000000" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        +91 00000 00000
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-emerald text-primary-foreground">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Email</div>
                      <a href="mailto:hello@sonachala.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        hello@sonachala.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-emerald text-primary-foreground">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Head Office</div>
                      <div className="text-sm text-muted-foreground">Mumbai, Maharashtra · Branches Pan-India</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-emerald text-primary-foreground">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Business Hours</div>
                      <div className="text-sm text-muted-foreground">Mon – Sat : 9:00 AM – 7:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="card-premium p-8 flex items-center gap-4 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white group-hover:scale-105 transition-transform">
                  <MessageCircle className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-display text-lg text-foreground">Chat on WhatsApp</div>
                  <div className="text-sm text-muted-foreground">Quick response · Usually within 1 hour</div>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 text-primary shrink-0" />
              </a>

              {/* Offices */}
              <div className="card-premium p-8">
                <h3 className="font-display text-xl text-foreground">Our Offices</h3>
                <div className="mt-5 space-y-4">
                  {[
                    { city: "Mumbai (Head Office)", desc: "Corporate headquarters & manufacturing" },
                    { city: "Delhi NCR", desc: "North India sales & distribution hub" },
                    { city: "Bangalore", desc: "South India operations center" },
                    { city: "Kolkata", desc: "East India regional office" },
                  ].map((office) => (
                    <div key={office.city} className="flex items-start gap-3">
                      <Building2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-foreground">{office.city}</div>
                        <div className="text-xs text-muted-foreground">{office.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ MAP ════════ */}
      <section className="h-[400px] bg-muted relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <MapPin className="mx-auto h-8 w-8 text-primary" />
            <p className="mt-3 font-medium">Map Integration</p>
            <p className="text-sm">Mumbai, Maharashtra, India</p>
          </div>
        </div>
      </section>

      {/* ════════ RESPONSE PROMISE ════════ */}
      <section className="py-20 gradient-section-alt">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 text-center md:grid-cols-3">
            {[
              { icon: Clock, title: "4-Hour Response", desc: "We reply to all enquiries within 4 business hours." },
              { icon: Phone, title: "Dedicated Support", desc: "Every client gets a dedicated relationship manager." },
              { icon: MessageCircle, title: "WhatsApp Connect", desc: "Quick queries answered via WhatsApp." },
            ].map((item) => (
              <div key={item.title} className="card-premium p-8">
                <item.icon className="mx-auto h-8 w-8 text-primary" />
                <h3 className="mt-4 font-display text-xl">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}