import Link from "next/link";
import HeroBlob from "@/components/HeroBlob";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Globe,
  Palette,
  Code2,
  TrendingUp,
  FileText,
  Search,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Design",
    desc: "Conversion-focused design that balances beauty with function.",
  },
  {
    icon: Palette,
    title: "Branding",
    desc: "Visual identities that are unmistakable and built to last.",
  },
  {
    icon: Code2,
    title: "Development",
    desc: "Clean, performant code on modern stacks — built to scale.",
  },
  {
    icon: TrendingUp,
    title: "Strategy",
    desc: "Market insight turned into actionable digital roadmaps.",
  },
  {
    icon: FileText,
    title: "Content",
    desc: "Words that convert. Story that sticks.",
  },
  {
    icon: Search,
    title: "SEO",
    desc: "Organic growth engineered from the ground up.",
  },
];

const process = [
  {
    num: "01",
    title: "Discover",
    desc: "Understanding your brand, goals, and audience before a single pixel is placed.",
  },
  {
    num: "02",
    title: "Wireframe",
    desc: "Mapping out structure, user flow, and content hierarchy so the design has a solid foundation.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Purpose-built layouts and visuals that reflect your brand and convert visitors into customers.",
  },
  {
    num: "04",
    title: "Build",
    desc: "Clean, modern code that turns the design into a fast, responsive, production-ready website.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="min-h-screen flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-24">
          <div>
            <p className="text-xs uppercase tracking-widest text-accent font-medium mb-6">
              Digital Agency · Boston
            </p>
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-none tracking-tight text-ink mb-8">
              We build digital experiences for{" "}
              <span className="text-accent">local businesses.</span>
            </h1>
            <p className="text-lg text-muted leading-relaxed mb-10 max-w-lg">
              Strategy-first. Design-second. Results always. Madison Bay Media
              is the partner world-class brands trust to define their digital
              presence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-ink text-bg text-sm font-medium px-7 py-3 rounded-full hover:bg-accent transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 md:w-[420px] md:h-[420px]">
              <HeroBlob />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 py-28">
        <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">
          What We Do
        </p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-ink mb-16 max-w-2xl leading-tight">
          Every service. One goal: growth.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-card border border-border rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <s.icon className="w-8 h-8 text-accent mb-6" />
              <h3 className="font-display font-bold text-xl text-ink mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Process */}
      <section className="bg-ink text-bg py-28">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">
            How We Work
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-bg mb-16 max-w-2xl leading-tight">
            A process built around your goals.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step) => (
              <div
                key={step.num}
                className="border border-gray-800 rounded-2xl p-8"
              >
                <p className="font-display font-bold text-4xl text-accent/30 mb-6">
                  {step.num}
                </p>
                <h3 className="font-display font-bold text-xl text-bg mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="bg-ink rounded-3xl px-10 py-20 text-center">
          <h2 className="font-display font-bold text-4xl md:text-6xl text-bg mb-6 leading-tight">
            Ready to build something great?
          </h2>
          <p className="text-gray-400 mb-10 max-w-md mx-auto">
            Let&apos;s talk about where your brand is headed and how we can help
            get you there faster.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-accent text-bg text-sm font-medium px-8 py-4 rounded-full hover:bg-blue-600 transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </main>
  );
}
