import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

const clients = [
  { name: "Acme Corp", industry: "SaaS / Technology" },
  { name: "Stratford", industry: "Financial Services" },
  { name: "Pinnacle", industry: "Real Estate" },
  { name: "Northgate", industry: "Healthcare" },
  { name: "Vantage", industry: "Private Equity" },
  { name: "Solaris", industry: "Clean Energy" },
  { name: "Meridian", industry: "Professional Services" },
  { name: "Crestwood", industry: "Consumer Goods" },
];

const steps = [
  { num: "01", title: "Discover", desc: "We immerse ourselves in your business, audience, and competitive landscape. No assumptions — only insight." },
  { num: "02", title: "Design", desc: "Strategy becomes visual. Every pixel is intentional, every interaction purposeful." },
  { num: "03", title: "Deliver", desc: "We ship fast, iterate faster. Your brand in the world — performing from day one." },
];

export default function ClientsPage() {
  return (
    <main>
      <PageHero
        label="Our Clients"
        title="Brands that trust us with what matters most."
        subtitle="From category leaders to disruptive newcomers — we partner with companies ready to own their market."
      />

      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {clients.map((c) => (
            <div
              key={c.name}
              className="group bg-card border border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden hover:border-accent transition-colors cursor-default"
            >
              <p className="font-display font-bold text-xl text-ink">{c.name}</p>
              <p className="absolute bottom-0 left-0 right-0 bg-accent text-bg text-xs font-medium py-2 translate-y-full group-hover:translate-y-0 transition-transform">
                {c.industry}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* How we work */}
      <section className="bg-ink py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">How We Work</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-bg mb-16 max-w-xl leading-tight">
            A process built for results.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="border border-gray-800 rounded-2xl p-8">
                <p className="font-display font-bold text-5xl text-accent/30 mb-4">{s.num}</p>
                <h3 className="font-display font-bold text-2xl text-bg mb-3">{s.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
