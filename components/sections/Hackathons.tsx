"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { hackathons } from "@/data/hackathons";
import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import {
  Trophy,
  Calendar,
  Users,
  ChevronDown,
  ChevronUp,
  Maximize2,
  X,
  Target,
  ExternalLink,
} from "lucide-react";

export default function Hackathons() {
  const [expandedId, setExpandedId] = useState<string | null>("1");
  const [activeImage, setActiveImage] = useState<{ src: string; title: string } | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="hackathons" className="section-padding relative bg-[#070d1d] overflow-hidden">
      <div className="section-container relative z-10">
        <SectionTitle
          tag="Competitions"
          title="National Hackathon Victories"
          subtitle="Battle-tested geospatial & AI systems engineered under rapid innovation sprints, solving critical national water and sustainability challenges."
          className="mb-10"
        />

        {/* Hackathon Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {hackathons.map((h, idx) => {
            const isExpanded = expandedId === h.id;

            return (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="h-full flex flex-col"
              >
                <GlowCard className="p-6 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    {/* Top Trophy Banner */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold font-mono">
                        <Trophy size={13} className="text-amber-400" />
                        <span>{h.achievement}</span>
                      </div>

                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar size={12} /> {h.date}
                      </span>
                    </div>

                    {/* Main Title & Event */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug tracking-tight">
                        {h.title}
                      </h3>
                      <p className="text-xs font-medium text-cyan-400 mt-0.5">{h.event}</p>
                      <p className="text-xs text-slate-400">{h.organizer}</p>
                    </div>

                    {/* Quick Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono">
                        Role: {h.myRole}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono flex items-center gap-1">
                        <Users size={11} /> Team: {h.teamSize}
                      </span>
                    </div>

                    {/* Solution Description */}
                    <div className="p-3.5 rounded-xl bg-[#030712]/70 border border-white/[0.06] text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1.5">
                      <div className="flex items-center gap-1.5 font-semibold text-cyan-400 font-mono text-[11px] uppercase">
                        <Target size={12} className="text-cyan-400" />
                        Solution Overview:
                      </div>
                      <p>{h.solution}</p>
                    </div>

                    {/* Award Ceremony Photo Preview if present */}
                    {h.image && (
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveImage({ src: h.image!, title: `${h.title} — ${h.achievement}` })}
                          className="w-full group/img relative rounded-xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/9] block text-left transition-all hover:border-cyan-400/40"
                        >
                          <img
                            src={h.image}
                            alt={`${h.title} Award Ceremony`}
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover/img:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-2.5 justify-between">
                            <span className="text-[11px] font-medium text-slate-200 flex items-center gap-1.5 font-mono">
                              <Maximize2 size={11} className="text-cyan-400" />
                              View Award Photo
                            </span>
                          </div>
                        </button>
                      </div>
                    )}

                    {/* Expandable Architecture Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-3 pt-1 overflow-hidden border-t border-white/[0.06]"
                        >
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block mb-0.5">
                              Problem Statement:
                            </span>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              {h.problemStatement}
                            </p>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block mb-0.5">
                              Impact:
                            </span>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              {h.description}
                            </p>
                          </div>

                          {/* Tech Stack Chips */}
                          <div className="flex flex-wrap gap-1 pt-1">
                            {h.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-400/5 text-cyan-300 border border-cyan-400/10"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Toggle Expand Button */}
                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <button
                      onClick={() => toggleExpand(h.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? "Show Less" : "Technical Details"}</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    {h.projectUrl && (
                      <a
                        href={h.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <span>Official Source</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#09152e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-3.5 border-b border-white/10 bg-[#060c1c]">
                <h4 className="text-xs font-bold text-white truncate">
                  {activeImage.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="p-3 overflow-auto flex items-center justify-center bg-black/40">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="max-h-[75vh] w-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
