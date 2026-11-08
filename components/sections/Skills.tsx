"use client";

import { useState } from "react";
import React from "react";
import { skillCategories } from "@/data/skills";
import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import {
  Satellite,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const categoryIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "Geospatial Analysis": Satellite,
  "Programming & Stack": Code2,
  "Development & Tools": Cpu,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    activeCategory === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative bg-[#070d1d] overflow-hidden">
      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionTitle
            tag="Capabilities"
            title="Geospatial & AI Technical Stack"
            subtitle="Spanning Satellite Earth Observation, Google Earth Engine, GeoAI Computer Vision pipelines, and WebGIS data architectures."
          />
        </div>

        <div className="space-y-6">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                    : "bg-[#030712] text-slate-400 border border-white/[0.08] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredCategories.map((category, idx) => {
              const Icon = categoryIconMap[category.category] || Layers;

              return (
                <GlowCard
                  key={category.category}
                  delay={idx * 0.05}
                  className="p-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center gap-2.5 pb-3 border-b border-white/[0.06]">
                      <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                        <Icon size={16} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm">
                          {category.category}
                        </h3>
                        <span className="text-[10px] font-mono text-slate-400">
                          {category.skills.length} Core Tools
                        </span>
                      </div>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-2 pt-1">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                        >
                          <span className="text-slate-200 text-xs font-medium flex items-center gap-1.5">
                            <CheckCircle2 size={13} className="text-cyan-400 flex-shrink-0" />
                            {skill.name}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded ${
                              skill.level === "Expert"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              );
            })}
          </div>
        </div>

        {/* Preferred Tech Stack Banner */}
        <div className="mt-8 p-4 rounded-xl bg-[#030712] border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <Sparkles size={15} />
            </div>
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm">Primary Production Stack</h4>
              <p className="text-[11px] text-slate-400">
                Optimized for high-throughput GeoAI inference and spatial vector processing
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 justify-center">
            {[
              "Python",
              "Google Earth Engine",
              "QGIS & PostGIS",
              "GeoPandas",
              "OpenCV",
              "Django",
              "React Native",
              "MapLibre GL",
            ].map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded text-xs font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
