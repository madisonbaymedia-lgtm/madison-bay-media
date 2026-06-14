import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

const team = [
  { name: "James Whitfield", role: "Founder & Creative Director", initials: "JW", gradient: "from-blue-500 to-indigo-700" },
  { name: "Sofia Reyes", role: "Head of Strategy", initials: "SR", gradient: "from-rose-400 to-pink-700" },
  { name: "Marcus Chen", role: "Lead Developer", initials: "MC", gradient: "from-emerald-400 to-teal-700" },
  { name: "Priya Nair", role: "Brand Director", initials: "PN", gradient: "from-amber-400 to-orange-600" },
];

const values = [
  { title: "Craft over shortcuts", desc: "We never ship something we wouldn't put our own name on. Every detail matters." },
  { title: "Strategy before aesthetics", desc: "Beautiful work that doesn't perform isn't good work. We start with the why." },
  { title: "Radical transparency", desc: "No black boxes. Clients see our thinking, not just our output." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        label="About Us"
        title="Founded in Boston. Built for the world."
      />

      {/* Story */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6 text-lg text-muted leading-relaxed">
            <p>
              Madison Bay Media was founded with a single belief: that great design and sharp strategy shouldn&apos;t be the exclusive privilege of large enterprises.
            </p>
            <p>
              We work with brands at every stage — from early-stage companies making their first digital impression to established names looking to modernize and grow. Our work spans web design, branding, development, and strategy, always anchored by the same commitment to craft and performance.
            </p>
            <p>
              Our name comes from the bay that shaped our city. Like the harbor, we&apos;re where things flow in and out — ideas, strategy, creativity, code. We move things.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { label: "Headquartered", value: "Boston, MA" },
              { label: "Focus", value: "Digital strategy, design & development" },
              { label: "Approach", value: "Strategy-first. Always." },
              { label: "Built for", value: "Brands ready to grow" },
            ].map((item) => (
              <div key={item.label} className="bg-card border border-border rounded-2xl px-6 py-5 flex justify-between items-center">
                <span className="text-sm text-muted">{item.label}</span>
                <span className="font-display font-semibold text-ink text-sm">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Manifesto */}
      <section className="border-y border-border py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-display font-bold text-3xl md:text-5xl text-ink leading-snug max-w-4xl">
            &ldquo;Great digital work lives at the intersection of sharp strategy, meticulous craft, and a genuine understanding of what moves people.&rdquo;
          </p>
        </div>
      </section>

      {/* Team */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-28">
        <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">The Team</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-ink mb-16 leading-tight">
          The people behind the work.
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((m) => (
            <div key={m.name} className="bg-card border border-border rounded-2xl p-6 text-center">
              <div
                className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white font-display font-bold text-xl mx-auto mb-4`}
              >
                {m.initials}
              </div>
              <p className="font-display font-semibold text-ink">{m.name}</p>
              <p className="text-sm text-muted mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Values */}
      <section className="bg-ink py-24 mb-0">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">Our Values</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-bg mb-16 leading-tight">
            How we think about work.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={v.title} className="border border-gray-800 rounded-2xl p-8">
                <p className="font-display font-bold text-5xl text-accent/20 mb-4">0{i + 1}</p>
                <h3 className="font-display font-bold text-xl text-bg mb-3">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
