"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificates } from "@/data/certificates";
import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import {
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Maximize2,
  X,
} from "lucide-react";

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeImage, setActiveImage] = useState<{ src: string; title: string } | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    certificates.forEach((c) => set.add(c.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredCertificates = certificates.filter((cert) => {
    if (selectedCategory === "All") return true;
    return cert.category === selectedCategory;
  });

  return (
    <section id="certifications" className="section-padding relative bg-[#030712] overflow-hidden">
      <div className="section-container relative z-10">
        <SectionTitle
          tag="Credentials"
          title="Verified Professional Certifications"
          subtitle="Specialized training and verified credentials from ISRO/NRSC, Oracle Cloud, UN Mappers, and academic GIS institutes."
          className="mb-8"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "bg-[#070d1d] text-slate-400 border border-white/[0.08] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="h-full flex flex-col"
              >
                <GlowCard className="p-5 flex flex-col justify-between h-full">
                  <div className="space-y-3.5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                        <ShieldCheck size={18} />
                      </div>
                      <span className="text-[10px] font-mono font-medium bg-white/[0.04] text-cyan-300 border border-white/[0.08] px-2.5 py-0.5 rounded-full uppercase">
                        {cert.category}
                      </span>
                    </div>

                    {/* Title & Organization */}
                    <div>
                      <h3 className="font-bold text-white text-sm sm:text-base leading-snug tracking-tight">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">
                        {cert.organization}
                      </p>
                    </div>

                    {/* Image preview if available */}
                    {cert.image && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveImage({ src: cert.image!, title: cert.title })}
                          className="w-full group/img relative rounded-xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/10] block text-left transition-all hover:border-cyan-400/40"
                        >
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-2.5 justify-between">
                            <span className="text-[11px] font-medium text-slate-200 flex items-center gap-1.5 font-mono">
                              <Maximize2 size={11} className="text-cyan-400" /> ISRO Training Ceremony
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">
                              NRSC
                            </span>
                          </div>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Footer Skills & Date */}
                  <div className="pt-4 space-y-3">
                    <div className="h-px bg-white/[0.06]" />

                    {/* Skill Chips */}
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-slate-400 text-[10px] font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 pt-0.5">
                      <span className="flex items-center gap-1 font-mono text-[11px]">
                        <Calendar size={11} /> {cert.date}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <CheckCircle2 size={11} />
                        Verified
                      </span>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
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
