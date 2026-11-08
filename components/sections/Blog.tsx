"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import {
  Calendar,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";

interface MediaItem {
  title: string;
  source: string;
  excerpt: string;
  date: string;
  type: string;
  link: string;
  color: string;
  image?: string;
}

const mediaCoverage: MediaItem[] = [
  {
    title: "2 JNTUH Students Win First Prize at Asian Conference on Remote Sensing",
    source: "Deccan Chronicle",
    excerpt: "Featured in Deccan Chronicle: Two final-year B.Tech Geoinformatics students from JNTU Hyderabad—Shiva Kumar Induri and M. Akhil Kumar—bagged the first prize at the 47th Asian Conference on Remote Sensing (ACRS 2026) in New Delhi in the ISRS-I-CON contest for 'Cool City AI', an open-source GeoAI and WebGIS platform mitigating Urban Heat Islands.",
    date: "October 28, 2026",
    type: "News Press",
    link: "https://www.deccanchronicle.com/southern-states/telangana/2-jntuh-students-win-first-prize-at-asian-conference-on-remote-sensing-1999489",
    color: "cyan",
  },
  {
    title: "జేఎన్‌టీయూ విద్యార్థులకు స్వర్ణపథకం — ‘కూల్ సిటీ ఏఐ’ (ACRS 2026)",
    source: "Eenadu (ఈనాడు) — Hyderabad Edition",
    excerpt: "Prominently featured in Eenadu print edition: Reports how JNTUH B.Tech Geoinformatics final year students Shiva Kumar Induri and M. Akhil Kumar won the 1st Place Gold Prize (₹25,000 cash award) at the 47th Asian Conference on Remote Sensing (ACRS 2026) in New Delhi for their innovation project ‘CoolCity AI’ in the ISRS I-CON contest.",
    date: "October 19, 2026",
    type: "Print Press",
    link: "https://epaper.eenadu.net",
    color: "amber",
    image: "/images/eenadu-coolcity-acrs-press.jpg",
  },
  {
    title: "UN Mappers Humanitarian Mapping Sessions at JNTU Hyderabad — Special Mention",
    source: "United Nations (UN Maps / UN Mappers)",
    excerpt: "Featured and given a Special Mention in UN Maps global news for playing a vital role in organizing humanitarian mapping sessions at JNTU Hyderabad and developing Hydro Harvest AI to calculate rooftop rainwater harvesting using satellite data & AI.",
    date: "May 2026",
    type: "UN Global News",
    link: "https://maps.un.org/news/un-mappers-humanitarian-mapping-sessions-jntu-hyderabad",
    color: "cyan",
  },
  {
    title: "‘ఏఐ’తో వర్షపు నీటిని ఒడిసిపట్టే విధానం — ‘హైడ్రో హార్వెస్టింగ్ ఏఐ’",
    source: "Eenadu (ఈనాడు) — Greater Hyderabad Edition",
    excerpt: "Prominently featured in Eenadu Greater Hyderabad print edition: Reports how JNTU Geoinformatics student Shiva Kumar Induri developed HydroHarvest AI using satellite imagery and 30-year rainfall analytics, receiving the national Jal Shakti Hackathon award in New Delhi.",
    date: "March 2026",
    type: "Print Press",
    link: "https://www.eenadu.net",
    color: "amber",
    image: "/images/eenadu-hydroharvest-press.jpg",
  },
  {
    title: "Rainwater Harvesting System With 'AI' - JNTU Student Develops 'Hydro Harvesting AI'",
    source: "ETV Bharat (Technology Section)",
    excerpt: "Profiles his background as a B.Tech Geoinformatics student at JNTU Hyderabad and roots in Adilabad, reporting how HydroHarvest AI utilizes satellite remote sensing to estimate urban rainwater runoff.",
    date: "March 2026",
    type: "News Press",
    link: "https://www.etvbharat.com",
    color: "emerald",
  },
  {
    title: "Who Developed 'Hydro Harvest AI'? 💧 | JNTU Student Innovation!",
    source: "Tone Academy (Current Affairs & General Studies)",
    excerpt: "Featured as a prominent current affairs topic for national competitive exams (UPSC, TGPSC), spotlighting how the platform bridges AI with spatial satellite data for sustainable water infrastructure.",
    date: "March 2026",
    type: "Educational Spotlight",
    link: "https://www.youtube.com",
    color: "purple",
  },
  {
    title: "World Water Day: Jal Shakti Hackathon 2025 National Winners Gazette",
    source: "Ministry of Jal Shakti, Government of India",
    excerpt: "Officially recognized under Project ID 4422 (JNTUH) for HydroHarvest AI, awarded ₹1,00,000 grant by the Union Minister of Jal Shakti at DAIC, New Delhi.",
    date: "Dec 2025",
    type: "Govt Publication",
    link: "https://jalshakti-ddws.gov.in",
    color: "blue",
  },
];

export default function Blog() {
  const [activeImage, setActiveImage] = useState<{ src: string; title: string } | null>(null);

  return (
    <section id="blog" className="section-padding relative bg-[#070d1d] overflow-hidden">
      <div className="section-container relative z-10">
        <SectionTitle
          tag="Press & Media"
          title="Media Coverage & Publications"
          subtitle="Featured in leading newspapers, UN Mappers global news, and government conclaves."
          className="mb-8"
        />

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mediaCoverage.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="h-full flex flex-col"
            >
              <GlowCard className="p-5 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  {/* Header: Source and Type */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 font-mono font-medium text-[10px] uppercase">
                      {post.type}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 font-mono text-[11px]">
                      <Calendar size={11} /> {post.date}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-cyan-400 font-mono block">
                      {post.source}
                    </span>
                    <h3 className="font-bold text-white text-sm sm:text-base leading-snug tracking-tight">
                      {post.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3 pt-0.5">
                      {post.excerpt}
                    </p>

                    {/* Image Thumbnail Preview if available */}
                    {post.image && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveImage({ src: post.image!, title: post.title })}
                          className="w-full group/img relative rounded-xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/9] block text-left transition-all hover:border-cyan-400/40"
                        >
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-2.5 justify-between">
                            <span className="text-[11px] font-medium text-slate-200 flex items-center gap-1.5 font-mono">
                              <Maximize2 size={11} className="text-cyan-400" /> Read Clipping
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">
                              Print
                            </span>
                          </div>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Read Source</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </GlowCard>
            </motion.div>
          ))}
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
