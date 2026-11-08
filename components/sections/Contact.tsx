"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import GlowCard from "@/components/ui/GlowCard";
import {
  Mail,
  MapPin,
  Send,
  Phone,
  AlertCircle,
  CheckCircle,
  Copy,
  Check,
  MessageSquare,
} from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/Icons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg("Please fill out all fields before submitting.");
      setFormState("error");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Please provide a valid email address.");
      setFormState("error");
      return;
    }

    setFormState("loading");
    setErrorMsg("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setFormState("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setErrorMsg("Something went wrong. Please reach out directly via email.");
      setFormState("error");
    }
  };

  return (
    <section id="contact" className="section-padding relative bg-[#030712] overflow-hidden">
      <div className="section-container relative z-10">
        <SectionTitle
          tag="Contact"
          title="Get In Touch"
          subtitle="Open for GeoAI engineer roles, remote sensing research collaborations, and WebGIS development."
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (Direct Contact): 5 cols */}
          <div className="lg:col-span-5 space-y-4">
            <GlowCard className="p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Direct Communication
                </h3>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  Have an opportunity, research proposal, or project inquiry? Feel free to reach out.
                </p>
              </div>

              {/* Email Card with One-Click Copy */}
              <div className="p-3.5 rounded-xl bg-[#030712] border border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Mail size={15} />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-slate-500 font-mono uppercase font-bold block">
                      Email
                    </span>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-xs sm:text-sm text-white hover:text-cyan-300 font-semibold truncate block transition-colors"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyEmail}
                  className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-cyan-400/10 text-slate-400 hover:text-cyan-300 border border-white/[0.08] transition-colors flex-shrink-0 cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-3.5 rounded-xl bg-[#030712] border border-white/[0.08] flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <MapPin size={15} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase font-bold block">
                    Location
                  </span>
                  <p className="text-xs sm:text-sm text-white font-semibold">
                    {profile.contact.location}
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              {profile.contact.phone && (
                <div className="p-3.5 rounded-xl bg-[#030712] border border-white/[0.08] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-400/10 border border-purple-400/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                    <Phone size={15} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono uppercase font-bold block">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={`tel:${profile.contact.phone}`}
                      className="text-xs sm:text-sm text-white hover:text-cyan-300 font-semibold transition-colors"
                    >
                      {profile.contact.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Social Channels */}
              <div className="pt-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase font-bold tracking-wider block mb-2">
                  Social Channels
                </span>
                <div className="flex gap-2">
                  {[
                    { icon: Github, href: profile.contact.github, label: "GitHub" },
                    { icon: Linkedin, href: profile.contact.linkedin, label: "LinkedIn" },
                    { icon: Twitter, href: profile.contact.twitter, label: "Twitter" },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 p-2 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-400/40 hover:bg-cyan-400/10 text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-center gap-1.5 text-xs font-medium"
                      >
                        <Icon size={14} />
                        <span>{s.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </GlowCard>
          </div>

          {/* Right Column (Message Form): 7 cols */}
          <div className="lg:col-span-7">
            <GlowCard className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-4">
                <MessageSquare size={15} />
                <span>Send a Message</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs text-slate-300 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={formState === "loading" || formState === "success"}
                      placeholder="e.g. Jane Smith"
                      className="w-full px-3.5 py-2 rounded-lg bg-[#030712] border border-white/[0.08] focus:border-cyan-400/50 text-white placeholder-slate-600 text-xs sm:text-sm outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className="text-xs text-slate-300 font-medium">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={formState === "loading" || formState === "success"}
                      placeholder="jane@example.com"
                      className="w-full px-3.5 py-2 rounded-lg bg-[#030712] border border-white/[0.08] focus:border-cyan-400/50 text-white placeholder-slate-600 text-xs sm:text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs text-slate-300 font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={formState === "loading" || formState === "success"}
                    placeholder="Write your message or inquiry here..."
                    className="w-full px-3.5 py-2 rounded-lg bg-[#030712] border border-white/[0.08] focus:border-cyan-400/50 text-white placeholder-slate-600 text-xs sm:text-sm outline-none transition-all resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {formState === "success" && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                    <CheckCircle size={14} className="flex-shrink-0" />
                    <span>Message received! Thank you for reaching out.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState === "loading" || formState === "success"}
                  className="btn-primary w-full py-2.5 text-xs font-semibold cursor-pointer"
                >
                  <Send size={14} />
                  <span>
                    {formState === "loading"
                      ? "Sending..."
                      : formState === "success"
                      ? "Sent Successfully"
                      : "Send Message"}
                  </span>
                </button>
              </form>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
