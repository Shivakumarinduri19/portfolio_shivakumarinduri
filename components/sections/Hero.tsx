"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  FolderOpen,
  Mail,
  MapPin,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/Icons";
import { profile } from "@/data/profile";

const socialLinks = [
  { icon: Github, href: profile.contact.github, label: "GitHub" },
  { icon: Linkedin, href: profile.contact.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: profile.contact.twitter, label: "Twitter" },
  { icon: Mail, href: `mailto:${profile.contact.email}`, label: "Email" },
];

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#030712] pt-28 pb-16"
    >
      {/* Subtle background ambient gradient */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[140px] pointer-events-none opacity-15"
        style={{ background: "radial-gradient(circle, #06b6d4 0%, #10b981 50%, transparent 70%)" }}
      />

      <div className="relative z-10 section-container w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (Hero Content): 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            {/* National Winner Live Banner */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-medium"
            >
              <Trophy size={14} className="text-amber-400" />
              <span>National Winner — Jal Shakti Hackathon 2025</span>
              <span className="text-amber-500/70">•</span>
              <span className="text-amber-200 font-mono">₹1,00,000 Grant</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="space-y-2"
            >
              <h1 className="text-display text-white tracking-tight">
                Architecting <br />
                <span className="gradient-text-cyan font-extrabold">Spatial AI & Geo-Data</span> <br />
                From Space.
              </h1>
            </motion.div>

            {/* Sub-headline & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="space-y-4"
            >
              <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
                I am <strong className="text-white font-semibold">{profile.name}</strong>, a Geoinformatics engineer & AI/ML specialist at JNTU Hyderabad leveraging satellite earth observation, Google Earth Engine, and computer vision pipelines to engineer precision models for climate, water, and smart infrastructure.
              </p>

              {/* Skill Pill badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  "Satellite Remote Sensing",
                  "Google Earth Engine",
                  "GeoAI & Computer Vision",
                  "WebGIS & PostGIS",
                  "Python / GeoPandas",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#0b152b] border border-white/[0.08] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="btn-primary cursor-pointer"
                id="hero-view-projects"
              >
                <FolderOpen size={15} />
                <span>Explore Projects</span>
                <ArrowRight size={14} />
              </button>

              <a
                href={profile.resumeUrl}
                download
                className="btn-secondary cursor-pointer"
                id="hero-download-resume"
              >
                <Download size={15} />
                <span>Download CV</span>
              </a>

              <button
                onClick={() => scrollToSection("contact")}
                className="btn-secondary cursor-pointer"
                id="hero-contact"
              >
                <Mail size={15} />
                <span>Contact</span>
              </button>
            </motion.div>

            {/* Social Links & Location metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/[0.08] text-xs text-slate-400"
            >
              <div className="flex items-center gap-1.5 font-medium text-slate-300">
                <MapPin size={13} className="text-cyan-400" />
                <span>{profile.contact.location}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 ml-1" />
              </div>

              <div className="flex items-center gap-2">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-slate-400 hover:text-cyan-400 transition-colors p-1.5 rounded-lg hover:bg-white/[0.04]"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column (Visual Portrait): 5 cols */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative w-full max-w-[320px] sm:max-w-[340px]"
            >
              {/* Clean Profile Photo Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#070d1d] shadow-xl">
                {!imageError ? (
                  <img
                    src="/images/profile.jpg?v=2"
                    alt="Shiva Kumar Induri"
                    className="w-full h-full object-cover"
                    style={{ transform: "scale(1.8)", transformOrigin: "center 34%" }}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0b152b] to-[#070d1d] flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-4xl font-extrabold text-cyan-400">SK</span>
                    <span className="text-xs text-slate-300 mt-2 font-mono">Shiva Kumar Induri</span>
                    <span className="text-[11px] text-slate-500 mt-1">JNTU Hyderabad</span>
                  </div>
                )}
                {/* Subtle gradient vignette at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent pointer-events-none" />
                
                {/* Bottom Overlay Label */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono px-3 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-semibold text-white">Available for GeoAI Roles</span>
                  </div>
                  <span className="text-[10px] text-cyan-300">CGPA 8.53</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
