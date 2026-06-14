"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import { Globe, Palette, Code2, TrendingUp, FileText, Search, ChevronDown } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Design",
    desc: "Your website is your best salesperson. We design sites that convert visitors into customers — combining world-class UX with pixel-perfect craft.",
    outcomes: ["Conversion-optimized layouts", "Mobile-first responsive design", "Accessibility compliance", "Brand-aligned visual language"],
  },
  {
    icon: Palette,
    title: "Branding",
    desc: "A brand is more than a logo. We build complete visual identities — from strategy and naming to typography, color, and motion.",
    outcomes: ["Brand strategy & positioning", "Logo & identity systems", "Brand guidelines", "Visual language development"],
  },
  {
    icon: Code2,
    title: "Development",
    desc: "Clean, scalable code on modern stacks. We build fast, secure web applications that perform under pressure.",
    outcomes: ["React / Next.js applications", "CMS integrations", "API development", "Performance optimization"],
  },
  {
    icon: TrendingUp,
    title: "Strategy",
    desc: "Data meets intuition. We develop digital strategies that align with your business goals and give you a clear competitive advantage.",
    outcomes: ["Digital roadmapping", "Competitive analysis", "Growth modeling", "Channel strategy"],
  },
  {
    icon: FileText,
    title: "Content",
    desc: "Words that work as hard as your brand. From website copy to long-form content, we tell stories that connect and convert.",
    outcomes: ["Website copywriting", "Content strategy", "Brand storytelling", "Editorial calendars"],
  },
  {
    icon: Search,
    title: "SEO",
    desc: "Sustainable organic growth, built from the ground up. Technical SEO, content optimization, and link strategy — all under one roof.",
    outcomes: ["Technical SEO audits", "Keyword strategy", "On-page optimization", "Link building"],
  },
];

const faqs = [
  { q: "How long does a typical project take?", a: "Most web design projects run 6–12 weeks from kick-off to launch. Branding engagements are typically 4–8 weeks. Timelines depend on scope and your team's feedback cadence." },
  { q: "Do you work with early-stage startups?", a: "Yes. We love working with founders who have clear vision and need a partner to bring it to life. We offer focused startup packages for lean teams." },
  { q: "What's your pricing structure?", a: "We work on fixed-scope project pricing and ongoing retainer arrangements. Every engagement starts with a strategy session to scope the work accurately." },
  { q: "Do you handle hosting and maintenance after launch?", a: "We offer post-launch support retainers for maintenance, performance monitoring, and ongoing iteration. We'll recommend the right hosting for your needs." },
  { q: "Can you work with an existing brand?", a: "Absolutely. Many of our projects involve evolving or extending an existing brand rather than starting from scratch. We'll do an honest audit first." },
];

export default function ServicesPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <main>
      <PageHero
        label="Services"
        title="What we do."
        subtitle="Six core disciplines. One integrated team. Built to take your brand further."
      />

      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-28">
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-ink">{s.title}</h3>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-6">{s.desc}</p>
              <ul className="space-y-2">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-2 text-sm text-ink">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 pb-28">
        <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">FAQ</p>
        <h2 className="font-display font-bold text-4xl text-ink mb-12">Common questions.</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display font-semibold text-ink">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-muted flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-muted leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
