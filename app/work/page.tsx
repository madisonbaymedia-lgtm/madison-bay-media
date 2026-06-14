"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

const allProjects = [
  { name: "Northgate Rebrand", tags: ["Branding", "Web Design"], category: "Branding", gradient: "from-indigo-400 to-blue-600" },
  { name: "Pinnacle Platform", tags: ["Development", "Strategy"], category: "Web", gradient: "from-rose-400 to-orange-500" },
  { name: "Solaris Campaign", tags: ["Content", "SEO"], category: "Strategy", gradient: "from-emerald-400 to-teal-600" },
  { name: "Meridian Identity", tags: ["Branding"], category: "Branding", gradient: "from-violet-400 to-purple-700" },
  { name: "Crestwood Commerce", tags: ["Development", "Web Design"], category: "Web", gradient: "from-amber-400 to-orange-600" },
  { name: "Vantage Growth Engine", tags: ["Strategy", "SEO"], category: "Strategy", gradient: "from-cyan-400 to-blue-500" },
  { name: "Acme Digital Presence", tags: ["Web Design", "Branding"], category: "Web", gradient: "from-pink-400 to-rose-600" },
  { name: "Stratford Editorial", tags: ["Content", "Branding"], category: "Branding", gradient: "from-lime-400 to-green-600" },
];

const filters = ["All", "Web", "Branding", "Strategy"];

export default function WorkPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? allProjects : allProjects.filter((p) => p.category === active);

  return (
    <main>
      <PageHero
        label="Our Work"
        title="Projects that define categories."
        subtitle="We partner with ambitious brands to build digital experiences that don't just look great — they perform."
      />

      {/* Filter tabs */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              active === f ? "bg-ink text-bg" : "bg-card border border-border text-ink hover:bg-border"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.name} className="group cursor-pointer">
              <div className={`rounded-2xl h-64 bg-gradient-to-br ${p.gradient} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <span className="text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    View Project →
                  </span>
                </div>
              </div>
              <h3 className="font-display font-semibold text-lg text-ink mb-1">{p.name}</h3>
              <div className="flex gap-2 flex-wrap">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs text-muted bg-card border border-border px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </main>
  );
}
