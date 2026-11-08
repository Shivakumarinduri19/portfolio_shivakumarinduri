"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Globe2, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Awards" },
  { href: "#resume", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 md:px-6 pt-3 pointer-events-none">
      <div
        className={cn(
          "section-container w-full mx-auto rounded-2xl transition-all duration-200 pointer-events-auto",
          scrolled
            ? "bg-[#030712]/90 backdrop-blur-xl border border-white/[0.08] shadow-lg py-2.5 px-4"
            : "bg-transparent py-3 px-2"
        )}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
              <Globe2 size={16} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm md:text-base text-white tracking-tight">
                Shiva Kumar <span className="text-cyan-400">Induri</span>
              </span>
              <span className="text-[10px] text-slate-400 -mt-0.5 tracking-wider uppercase font-mono">
                GeoAI & Geoinformatics
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#091122]/80 px-2 py-1 rounded-full border border-white/[0.08]">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 font-semibold"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href="/resume.pdf"
              download
              className="hidden sm:inline-flex btn-primary text-xs py-1.5 px-3"
            >
              <FileText size={13} />
              <span>Resume</span>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden section-container mt-2 pointer-events-auto"
          >
            <div className="bg-[#070d1d]/95 backdrop-blur-2xl border border-white/[0.1] rounded-2xl p-3 shadow-xl space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-slate-300 hover:text-cyan-300 hover:bg-white/[0.04] transition-colors text-sm font-medium flex items-center justify-between"
                >
                  <span>{link.label}</span>
                </button>
              ))}
              <div className="pt-2 border-t border-white/[0.08]">
                <a
                  href="/resume.pdf"
                  download
                  className="btn-primary w-full justify-center text-xs py-2"
                >
                  <FileText size={14} /> Download Resume (PDF)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
