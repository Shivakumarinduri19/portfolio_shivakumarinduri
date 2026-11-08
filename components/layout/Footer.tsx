"use client";

import { Mail, Globe2, ArrowUp, MapPin } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/Icons";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Competitions", href: "#hackathons" },
  { label: "Credentials", href: "#certifications" },
  { label: "Awards", href: "#achievements" },
  { label: "Experience", href: "#resume" },
  { label: "Media", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Github, href: profile.contact.github, label: "GitHub" },
  { icon: Linkedin, href: profile.contact.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: profile.contact.twitter, label: "Twitter" },
  { icon: Mail, href: `mailto:${profile.contact.email}`, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#020611] overflow-hidden">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <Globe2 size={16} />
              </div>
              <span className="font-bold text-base text-white">
                Shiva Kumar <span className="text-cyan-400">Induri</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Geoinformatics & GeoAI developer transforming earth observation satellite data, computer vision, and spatial models into scalable sustainable solutions.
            </p>

            {/* Status indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Available for GeoAI & GIS Roles / Research
            </div>

            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.02] text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/10 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-slate-400 hover:text-cyan-300 transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
              Contact
            </h3>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-cyan-400 flex-shrink-0" />
                <span>Hyderabad, Telangana, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-cyan-400 flex-shrink-0" />
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="hover:text-cyan-300 transition-colors break-all"
                >
                  {profile.contact.email}
                </a>
              </div>
              <div className="pt-2">
                <button
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-cyan-400/30 text-slate-300 hover:text-cyan-300 text-xs transition-colors cursor-pointer"
                >
                  <ArrowUp size={12} />
                  Back to Top
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-10 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Shiva Kumar Induri. All rights reserved.</p>
          <p>Next.js & Geospatial Engineering</p>
        </div>
      </div>
    </footer>
  );
}
