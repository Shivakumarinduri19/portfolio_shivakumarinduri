"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowLeft,
  ChevronUp,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Trophy,
  GraduationCap,
  CheckCircle2,
  Copy,
  Check,
  Send,
  AlertCircle,
  CheckCircle,
  Calendar,
  Briefcase,
  Maximize2,
  X,
  Menu,
  Layers,
  Award,
  Newspaper,
} from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/Icons";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { achievements } from "@/data/achievements";

const SlideScene = dynamic(() => import("@/components/three/SlideScene"), {
  ssr: false,
});

const SLIDES = [
  { id: "intro", label: "Overview" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Capabilities" },
  { id: "awards", label: "Honors" },
  { id: "news", label: "Press" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const MEDIA_ITEMS = [
  {
    title: "2 JNTUH Students Win First Prize at Asian Conference on Remote Sensing",
    source: "Deccan Chronicle",
    excerpt:
      "Recognizes Shiva Kumar Induri & M. Akhil Kumar for winning 1st Prize at ACRS 2026 in New Delhi with CoolCity AI.",
    date: "Oct 28, 2026",
    type: "National Press",
    link: "https://www.deccanchronicle.com/southern-states/telangana/2-jntuh-students-win-first-prize-at-asian-conference-on-remote-sensing-1999489",
  },
  {
    title: "జేఎన్‌టీయూ విద్యార్థులకు స్వర్ణపథకం — ‘కూల్ సిటీ ఏఐ’ (ACRS 2026)",
    source: "Eenadu (ఈనాడు)",
    excerpt:
      "Print edition feature spotlighting the 1st Place Gold Prize (₹25,000) at ACRS 2026 in New Delhi.",
    date: "Oct 19, 2026",
    type: "Print Edition",
    link: "https://epaper.eenadu.net",
    image: "/images/eenadu-coolcity-acrs-press.jpg",
  },
  {
    title: "UN Mappers Humanitarian Mapping Sessions at JNTU Hyderabad",
    source: "United Nations (UN Maps)",
    excerpt:
      "Special Mention in UN Maps global news for humanitarian mapping leadership and HydroHarvest AI.",
    date: "May 2026",
    type: "Global Feature",
    link: "https://maps.un.org/news/un-mappers-humanitarian-mapping-sessions-jntu-hyderabad",
  },
  {
    title: "‘ఏఐ’తో వర్షపు నీటిని ఒడిసిపట్టే విధానం — ‘హైడ్రో హార్వెస్టింగ్ ఏఐ’",
    source: "Eenadu (ఈనాడు)",
    excerpt:
      "Greater Hyderabad print feature on HydroHarvest AI receiving the national Jal Shakti Hackathon award.",
    date: "Mar 2026",
    type: "Print Edition",
    link: "https://www.eenadu.net",
    image: "/images/eenadu-hydroharvest-press.jpg",
  },
  {
    title: "Rainwater Harvesting System With 'AI' - JNTU Student Develops 'Hydro Harvesting AI'",
    source: "ETV Bharat",
    excerpt:
      "Profiles how HydroHarvest AI applies satellite remote sensing and AI to estimate urban rainwater runoff.",
    date: "Mar 2026",
    type: "Digital Press",
    link: "https://www.etvbharat.com",
  },
  {
    title: "World Water Day: Jal Shakti Hackathon 2025 National Winners Gazette",
    source: "Ministry of Jal Shakti, Govt. of India",
    excerpt:
      "Official recognition under Project ID 4422 (JNTUH) for HydroHarvest AI with an INR 1,00,000 grant.",
    date: "Dec 2025",
    type: "Govt. Gazette",
    link: "https://jalshakti-ddws.gov.in",
  },
];

const EXPERIENCE_ITEMS = [
  {
    role: "Founder & Lead Developer — HydroHarvest AI",
    org: "JNTUH Project Lab",
    period: "Mar 2026 – Present",
    badge: "₹1,00,000 Grant",
    summary:
      "Architected an automated rooftop rainwater harvesting suite combining satellite imagery, 30-year rainfall analytics, and PostGIS. National Winner at Jal Shakti Hackathon 2025.",
  },
  {
    role: "Lead GeoAI Developer — CoolCity AI",
    org: "JNTUH Project Lab",
    period: "2024 – 2026",
    badge: "ACRS Gold Prize",
    summary:
      "Engineered an open-source GeoAI & WebGIS platform for Urban Heat Island mitigation using Landsat 8/9 TIRS & Google Earth Engine. Gold Prize (₹25,000) at ACRS 2026.",
  },
  {
    role: "Technical Trainee (Winter Internship)",
    org: "India Space Lab",
    period: "Feb – Mar 2026",
    badge: "Aerospace",
    summary:
      "Prototyped sensor-to-satellite data pipelines for CanSat & CubeSat payloads, drone telemetry, and EO-driven agricultural monitoring.",
  },
  {
    role: "Industrial Trainee",
    org: "Govt. of Telangana, Irrigation & CAD Dept",
    period: "Dec 2023 – Jun 2024",
    badge: "Hydraulics",
    summary:
      "Conducted hydraulic field surveys, AutoCAD canal network drafting, and water distribution monitoring for state irrigation infrastructure.",
  },
];

export default function SlideDeck() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [activeImage, setActiveImage] = useState<{ src: string; title: string } | null>(null);
  const [imageError, setImageError] = useState(false);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const slideContentRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= SLIDES.length || index === activeSlide) return;
      if (isTransitioningRef.current) return;

      isTransitioningRef.current = true;
      setMobileMenuOpen(false);

      const container = slideContentRef.current;
      if (container) {
        const direction = index > activeSlide ? 1 : -1;
        gsap.to(container, {
          opacity: 0,
          y: -22 * direction,
          duration: 0.24,
          ease: "power2.in",
          onComplete: () => {
            setActiveSlide(index);
            if (scrollContainerRef.current) {
              scrollContainerRef.current.scrollTop = 0;
            }
            gsap.fromTo(
              container,
              { opacity: 0, y: 26 * direction },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power3.out",
                onComplete: () => {
                  isTransitioningRef.current = false;
                },
              }
            );
          },
        });
      } else {
        setActiveSlide(index);
        isTransitioningRef.current = false;
      }
    },
    [activeSlide]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-slide-item]",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, slideContentRef);
    return () => ctx.revert();
  }, [activeSlide, projectFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeImage) {
        if (e.key === "Escape") setActiveImage(null);
        return;
      }
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goToSlide(activeSlide + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goToSlide(activeSlide - 1);
      } else if (e.key >= "1" && e.key <= String(SLIDES.length)) {
        goToSlide(Number(e.key) - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSlide, activeImage, goToSlide]);

  useEffect(() => {
    let wheelLock = false;

    const onWheel = (e: WheelEvent) => {
      if (activeImage || Math.abs(e.deltaY) < 18) return;

      const scroller = scrollContainerRef.current;
      if (scroller) {
        const { scrollTop, scrollHeight, clientHeight } = scroller;
        const canScrollDown = scrollTop + clientHeight < scrollHeight - 4;
        const canScrollUp = scrollTop > 4;

        if (e.deltaY > 0 && canScrollDown) return;
        if (e.deltaY < 0 && canScrollUp) return;
      }

      if (wheelLock || isTransitioningRef.current) return;
      wheelLock = true;

      if (e.deltaY > 0) {
        goToSlide(activeSlide + 1);
      } else {
        goToSlide(activeSlide - 1);
      }

      setTimeout(() => {
        wheelLock = false;
      }, 650);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [activeSlide, activeImage, goToSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || activeImage) return;
    const diff = touchStartYRef.current - e.changedTouches[0].clientY;
    touchStartYRef.current = null;

    if (Math.abs(diff) < 55) return;

    const scroller = scrollContainerRef.current;
    if (scroller) {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      if (diff > 0 && scrollTop + clientHeight < scrollHeight - 6) return;
      if (diff < 0 && scrollTop > 6) return;
    }

    if (diff > 0) goToSlide(activeSlide + 1);
    else goToSlide(activeSlide - 1);
  };

  const projectCategories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    const list =
      projectFilter === "All"
        ? projects
        : projects.filter((p) => p.category === projectFilter);
    return list.slice(0, 6);
  }, [projectFilter]);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg("Please complete all required fields.");
      setFormState("error");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Please enter a valid email address.");
      setFormState("error");
      return;
    }
    setFormState("loading");
    setErrorMsg("");
    await new Promise((r) => setTimeout(r, 700));
    setFormState("success");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div
      className="relative w-full h-[100dvh] overflow-hidden bg-[#f0f9ff] text-slate-900 select-none"
      style={{ backgroundColor: "#f0f9ff", color: "#0f172a" }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Persistent Light Three.js 3D Background */}
      <SlideScene activeSlide={activeSlide} />

      {/* Floating Light Glassy Pill Header */}
      <header className="fixed top-3 left-4 right-4 z-40 pointer-events-none">
        <div className="max-w-6xl mx-auto px-4 py-2.5 rounded-2xl bg-white/70 backdrop-blur-2xl border border-white/95 shadow-[0_8px_28px_rgba(37,99,235,0.08)] flex items-center justify-between pointer-events-auto">
          <button
            onClick={() => goToSlide(0)}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Globe2 size={16} />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-900 block leading-tight tracking-tight">
                Shiva Kumar <span className="text-sky-600">Induri</span>
              </span>
              <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider">
                GeoAI & Geoinformatics
              </span>
            </div>
          </button>

          {/* Desktop Slide Pills */}
          <nav className="hidden lg:flex items-center gap-1 bg-sky-50/70 px-1.5 py-1 rounded-full border border-white">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => goToSlide(idx)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeSlide === idx
                    ? "bg-sky-500 text-white font-semibold shadow-sm"
                    : "text-slate-700 hover:text-sky-600 hover:bg-white/80"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              download
              className="hidden sm:inline-flex btn-primary text-xs py-1.5 px-3.5 rounded-xl"
            >
              <FileText size={13} />
              <span>Resume</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-white/80 border border-white text-slate-800 hover:text-sky-600 cursor-pointer shadow-xs"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Light Glassy Slide Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-50 lg:hidden bg-white/90 backdrop-blur-2xl border border-white rounded-2xl p-3 shadow-xl space-y-1">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => goToSlide(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between cursor-pointer ${
                activeSlide === idx
                  ? "bg-sky-500 text-white"
                  : "text-slate-800 hover:bg-sky-50"
              }`}
            >
              <span>{s.label}</span>
              <span
                className={`text-[11px] font-mono ${
                  activeSlide === idx ? "text-blue-100" : "text-slate-500"
                }`}
              >
                0{idx + 1}
              </span>
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200/70">
            <a
              href={profile.resumeUrl}
              download
              className="btn-primary w-full justify-center text-xs py-2.5"
            >
              <Download size={13} /> Download Resume
            </a>
          </div>
        </div>
      )}

      {/* Right-Side Minimal Dot Indicator */}
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3">
        {SLIDES.map((s, idx) => {
          const isActive = activeSlide === idx;
          return (
            <button
              key={s.id}
              onClick={() => goToSlide(idx)}
              className="group flex items-center gap-2.5 cursor-pointer"
              aria-label={`Go to ${s.label} slide`}
            >
              <span
                className={`text-[11px] font-mono transition-all ${
                  isActive
                    ? "opacity-100 text-sky-700 font-semibold"
                    : "opacity-0 group-hover:opacity-100 text-slate-700 font-medium"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2 h-6 bg-sky-500 shadow-sm"
                    : "w-2 h-2 bg-slate-400/70 group-hover:bg-sky-500"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Main Slide Viewport */}
      <main className="relative z-10 w-full h-full flex items-center justify-center pt-20 pb-16 px-4 sm:px-8 md:px-14">
        <div
          ref={scrollContainerRef}
          className="w-full max-w-6xl max-h-full overflow-y-auto overflow-x-hidden py-3 pr-1 select-text"
          style={{ scrollbarWidth: "thin" }}
        >
          <div ref={slideContentRef} className="w-full">
            {/* SLIDE 0: PREMIUM LANDING HERO */}
            {activeSlide === 0 && (
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div
                    data-slide-item
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white bg-white/75 backdrop-blur-md text-sky-800 text-xs font-semibold shadow-xs"
                  >
                    <Trophy size={13} className="text-sky-600" />
                    <span>National Jal Shakti Winner • ACRS 2026 Gold Medalist</span>
                  </div>

                  <div data-slide-item className="space-y-3">
                    <h1 className="text-display text-slate-900">
                      Problem-Solving <br />
                      <span className="gradient-text-blue">Through Innovation.</span>
                    </h1>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl">
                      I am <strong className="text-slate-900 font-semibold">{profile.name}</strong>, a Geoinformatics & AI/ML engineer at{" "}
                      <span className="text-sky-600 font-semibold">JNTU Hyderabad</span> building production satellite analytics, Google Earth Engine pipelines, and scalable GeoAI platforms.
                    </p>
                  </div>

                  <div data-slide-item className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => goToSlide(2)}
                      className="btn-primary cursor-pointer"
                    >
                      <span>View Selected Work</span>
                      <ArrowRight size={14} />
                    </button>
                    <a
                      href={profile.resumeUrl}
                      download
                      className="btn-secondary cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download CV</span>
                    </a>
                    <button
                      onClick={() => goToSlide(7)}
                      className="btn-secondary cursor-pointer"
                    >
                      <Mail size={14} />
                      <span>Get in Touch</span>
                    </button>
                  </div>

                  {/* Clean Landing Page KPI Strip */}
                  <div
                    data-slide-item
                    className="grid grid-cols-3 gap-3 pt-2 max-w-lg"
                  >
                    {[
                      { value: "₹1.25L+", label: "Grants & Prizes" },
                      { value: "8+", label: "GeoAI Systems" },
                      { value: "8.53", label: "B.Tech CGPA" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="clean-card px-3.5 py-3 text-left"
                      >
                        <div className="text-lg sm:text-xl font-bold font-mono text-sky-600">
                          {stat.value}
                        </div>
                        <div className="text-[11px] text-slate-700 font-medium">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div data-slide-item className="lg:col-span-5 flex justify-center">
                  <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-3xl overflow-hidden border-2 border-white bg-white/70 backdrop-blur-xl shadow-xl">
                    {!imageError ? (
                      <img
                        src="/images/profile.jpg?v=2"
                        alt={profile.name}
                        className="w-full h-full object-cover"
                        style={{ transform: "scale(1.8)", transformOrigin: "center 34%" }}
                        onError={() => setImageError(true)}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-sky-50">
                        <span className="text-4xl font-bold text-sky-600">SK</span>
                        <span className="text-xs text-slate-700 mt-2">{profile.name}</span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs px-3.5 py-2.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white shadow-sm">
                      <span className="flex items-center gap-2 text-slate-900 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                        Open for GeoAI Roles
                      </span>
                      <span className="font-mono text-sky-600 font-bold">JNTUH</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 1: ABOUT */}
            {activeSlide === 1 && (
              <div className="space-y-6">
                <div data-slide-item className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                    02 / About
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Bridging Earth Observation & Machine Intelligence
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                    Transforming multispectral satellite data into high-precision decision platforms for climate resilience and water security.
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-5">
                  <div data-slide-item className="lg:col-span-7 clean-card p-6 space-y-4">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      I am a final-year <strong className="text-slate-900 font-semibold">B.Tech Geoinformatics</strong> student at JNTU Hyderabad with a minor in{" "}
                      <strong className="text-slate-900 font-semibold">Artificial Intelligence & Machine Learning</strong>. My work pairs Google Earth Engine and computer vision to model urban heat islands, rooftop rainwater harvesting, and precision agriculture.
                    </p>
                    <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-100 text-xs sm:text-sm text-slate-700">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-sky-700 font-bold block mb-1">
                        Career Focus
                      </span>
                      {profile.careerObjective}
                    </div>
                  </div>

                  <div data-slide-item className="lg:col-span-5 clean-card p-5 space-y-3.5">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-sky-600 font-bold flex items-center gap-2">
                      <Layers size={14} /> Core Competencies
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {profile.expertise.map((item) => (
                        <div
                          key={item.label}
                          className="p-2.5 rounded-xl bg-white/75 border border-white text-xs text-slate-800 font-medium flex items-center gap-2 shadow-2xs"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 flex-shrink-0" />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 2: PROJECTS */}
            {activeSlide === 2 && (
              <div className="space-y-5">
                <div
                  data-slide-item
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                      03 / Selected Work
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      Featured Geospatial & GeoAI Systems
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {projectCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setProjectFilter(cat)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                          projectFilter === cat
                            ? "bg-sky-500 text-white shadow-sm"
                            : "bg-white/75 text-slate-700 border border-white hover:bg-white hover:text-sky-600"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      data-slide-item
                      className="clean-card p-5 flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-100 font-semibold">
                            {project.category}
                          </span>
                          {project.awardTitle && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-white bg-sky-500 px-2 py-0.5 rounded-full">
                              <Trophy size={10} />
                              Awarded
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-slate-900 text-base leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-3 pt-2.5 border-t border-slate-200/70">
                        <div className="flex flex-wrap gap-1">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-white/80 border border-sky-100 text-slate-700 text-[10px] font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-white/80 border border-slate-200/80 hover:bg-sky-50 hover:text-sky-600 text-slate-700 transition-colors"
                                title="Source Code"
                              >
                                <Github size={14} />
                              </a>
                            )}
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-white/80 border border-slate-200/80 hover:bg-sky-50 hover:text-sky-600 text-slate-700 transition-colors"
                                title="Live Demo"
                              >
                                <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700"
                          >
                            Case Study <ArrowRight size={12} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 3: CAPABILITIES / SKILLS */}
            {activeSlide === 3 && (
              <div className="space-y-5">
                <div data-slide-item className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                    04 / Capabilities
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Geospatial & AI Engineering Stack
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.category}
                      data-slide-item
                      className="clean-card p-5 space-y-3.5"
                    >
                      <h3 className="font-bold text-slate-900 text-sm pb-2.5 border-b border-slate-200/70">
                        {cat.category}
                      </h3>
                      <div className="space-y-2">
                        {cat.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-white/75 border border-white"
                          >
                            <span className="text-xs text-slate-800 font-medium flex items-center gap-2">
                              <CheckCircle2 size={13} className="text-sky-600 flex-shrink-0" />
                              {skill.name}
                            </span>
                            <span
                              className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                                skill.level === "Expert"
                                  ? "bg-sky-500 text-white"
                                  : "bg-sky-50 text-sky-700 border border-sky-100"
                              }`}
                            >
                              {skill.level}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  data-slide-item
                  className="clean-card p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <span className="text-xs font-semibold text-slate-900">
                    Production Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "Google Earth Engine", "QGIS & PostGIS", "GeoPandas", "OpenCV", "Django", "React Native", "MapLibre GL"].map(
                      (t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/80 border border-sky-100 text-slate-800"
                        >
                          {t}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 4: HONORS & AWARDS */}
            {activeSlide === 4 && (
              <div className="space-y-5">
                <div
                  data-slide-item
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                      05 / Honors
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      Awards, Mapathons & Milestones
                    </h2>
                  </div>

                  <button
                    onClick={() => goToSlide(5)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700 cursor-pointer self-start sm:self-auto"
                  >
                    <Newspaper size={13} />
                    <span>View Press Coverage</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {achievements.slice(0, 6).map((ach) => (
                    <div
                      key={ach.id}
                      data-slide-item
                      className="clean-card p-4.5 flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-sky-600 font-semibold uppercase flex items-center gap-1">
                            <Award size={11} /> {ach.type}
                          </span>
                          <span className="text-slate-500">{ach.date}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm leading-snug">
                          {ach.title}
                        </h3>
                        <p className="text-xs text-slate-600 font-medium">{ach.organization}</p>
                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                          {ach.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 text-xs">
                        {ach.image ? (
                          <button
                            onClick={() => setActiveImage({ src: ach.image!, title: ach.title })}
                            className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-700 font-semibold cursor-pointer"
                          >
                            <Maximize2 size={11} /> View Photo
                          </button>
                        ) : (
                          <span />
                        )}
                        {ach.link && (
                          <a
                            href={ach.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-slate-700 hover:text-sky-600 font-medium"
                          >
                            {ach.linkText || "Source"} <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 5: PRESS & MEDIA */}
            {activeSlide === 5 && (
              <div className="space-y-5">
                <div
                  data-slide-item
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                      06 / Press
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      Media Coverage & Publications
                    </h2>
                  </div>

                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700"
                  >
                    <span>All Media Coverage</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {MEDIA_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      data-slide-item
                      className="clean-card p-4.5 flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-sky-700 bg-sky-50 border border-sky-100 px-2 py-0.5 rounded-md uppercase font-semibold">
                            {item.type}
                          </span>
                          <span className="text-slate-500">{item.date}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-sky-600 block pt-0.5">
                          {item.source}
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {item.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 text-xs">
                        {item.image ? (
                          <button
                            onClick={() => setActiveImage({ src: item.image!, title: item.title })}
                            className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-700 font-semibold cursor-pointer"
                          >
                            <Maximize2 size={11} /> Clipping
                          </button>
                        ) : (
                          <span />
                        )}
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-700 font-semibold"
                        >
                          Read Article <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 6: EXPERIENCE & EDUCATION */}
            {activeSlide === 6 && (
              <div className="space-y-5">
                <div
                  data-slide-item
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                      07 / Experience
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      Engineering Roles & Education
                    </h2>
                  </div>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="btn-primary text-xs py-2 px-3.5 self-start sm:self-auto"
                  >
                    <Download size={13} /> Download Full CV
                  </a>
                </div>

                <div className="grid lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 space-y-3">
                    {EXPERIENCE_ITEMS.map((exp) => (
                      <div
                        key={exp.role}
                        data-slide-item
                        className="clean-card p-4.5 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-sky-50 text-sky-700 border border-sky-100">
                            {exp.badge}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                            <Calendar size={11} /> {exp.period}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm">{exp.role}</h3>
                        <p className="text-xs text-sky-600 font-medium flex items-center gap-1">
                          <Briefcase size={11} /> {exp.org}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">{exp.summary}</p>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-sky-600 font-bold">
                      <GraduationCap size={14} /> Academic Background
                    </div>
                    {profile.education.map((edu) => (
                      <div
                        key={edu.degree}
                        data-slide-item
                        className="clean-card p-4 space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{edu.degree}</h4>
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-sky-500 text-white flex-shrink-0">
                            {edu.gpa}
                          </span>
                        </div>
                        <p className="text-xs text-sky-600 font-medium">{edu.institution}</p>
                        <p className="text-xs text-slate-600">{edu.description}</p>
                        <span className="text-[10px] font-mono text-slate-500 block">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 7: CONTACT */}
            {activeSlide === 7 && (
              <div className="space-y-6">
                <div data-slide-item className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">
                    08 / Contact
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Let&apos;s Build Together
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Available for GeoAI engineering roles, remote sensing research, and WebGIS development.
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                  <div data-slide-item className="lg:col-span-5 clean-card p-5 space-y-3.5">
                    <div className="p-3 rounded-xl bg-white/80 border border-white flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <Mail size={15} className="text-sky-600 flex-shrink-0" />
                        <a
                          href={`mailto:${profile.contact.email}`}
                          className="text-xs sm:text-sm text-slate-900 font-medium truncate hover:text-sky-600"
                        >
                          {profile.contact.email}
                        </a>
                      </div>
                      <button
                        onClick={copyEmail}
                        className="p-1.5 rounded-lg bg-sky-50 border border-sky-100 text-slate-700 hover:text-sky-600 cursor-pointer"
                        title="Copy email"
                      >
                        {copied ? <Check size={14} className="text-sky-600" /> : <Copy size={14} />}
                      </button>
                    </div>

                    <div className="p-3 rounded-xl bg-white/80 border border-white flex items-center gap-2.5 text-xs sm:text-sm text-slate-900 font-medium">
                      <MapPin size={15} className="text-sky-600 flex-shrink-0" />
                      <span>{profile.contact.location}</span>
                    </div>

                    {profile.contact.phone && (
                      <div className="p-3 rounded-xl bg-white/80 border border-white flex items-center gap-2.5 text-xs sm:text-sm text-slate-900 font-medium">
                        <Phone size={15} className="text-sky-600 flex-shrink-0" />
                        <a href={`tel:${profile.contact.phone}`} className="hover:text-sky-600">
                          {profile.contact.phone}
                        </a>
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      {[
                        { icon: Github, href: profile.contact.github, label: "GitHub" },
                        { icon: Linkedin, href: profile.contact.linkedin, label: "LinkedIn" },
                        ...(profile.contact.twitter
                          ? [{ icon: Twitter, href: profile.contact.twitter, label: "Twitter" }]
                          : []),
                      ].map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 p-2.5 rounded-xl bg-white/80 border border-white hover:border-sky-300 hover:bg-sky-50 text-slate-800 hover:text-sky-700 flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors"
                          >
                            <Icon size={14} />
                            <span>{s.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  <div data-slide-item className="lg:col-span-7 clean-card p-5 sm:p-6">
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="grid sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="text-xs text-slate-800 font-semibold block mb-1">
                            Name
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your name"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200/80 focus:border-blue-500 text-slate-900 placeholder-slate-400 text-sm outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-slate-800 font-semibold block mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200/80 focus:border-blue-500 text-slate-900 placeholder-slate-400 text-sm outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-slate-800 font-semibold block mb-1">
                          Message
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell me about your project or opportunity..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200/80 focus:border-blue-500 text-slate-900 placeholder-slate-400 text-sm outline-none resize-none transition-colors"
                        />
                      </div>

                      {errorMsg && (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
                          <AlertCircle size={14} /> <span>{errorMsg}</span>
                        </div>
                      )}
                      {formState === "success" && (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 text-xs font-medium">
                          <CheckCircle size={14} /> <span>Message sent! Thank you for reaching out.</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={formState === "loading"}
                        className="btn-primary w-full py-2.5 text-xs cursor-pointer rounded-xl"
                      >
                        <Send size={14} />
                        <span>{formState === "loading" ? "Sending..." : "Send Message"}</span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Bottom Light Glassy Controls */}
      <footer className="fixed bottom-3 left-4 right-4 z-40 pointer-events-none">
        <div className="max-w-6xl mx-auto px-4 py-2 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/95 shadow-sm flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-sky-600 font-bold">
              0{activeSlide + 1}
              <span className="text-slate-400 font-normal"> / 0{SLIDES.length}</span>
            </span>
            <span className="hidden sm:inline text-xs text-slate-800 font-medium">
              {SLIDES[activeSlide].label}
            </span>
          </div>

          {activeSlide === 0 && (
            <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-slate-600">
              <span>Scroll or use ↑ ↓ keys</span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronUp size={15} className="hidden sm:block" />
              <ArrowLeft size={15} className="sm:hidden" />
            </button>
            <button
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide === SLIDES.length - 1}
              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronDown size={15} className="hidden sm:block" />
              <ArrowRight size={15} className="sm:hidden" />
            </button>
          </div>
        </div>
      </footer>

      {/* Image Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white/90 backdrop-blur-2xl border border-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-3.5 border-b border-slate-200/70 bg-white/70">
              <h4 className="text-xs font-bold text-slate-900 truncate">{activeImage.title}</h4>
              <button
                onClick={() => setActiveImage(null)}
                className="p-1 rounded-lg text-slate-600 hover:text-sky-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-3 overflow-auto flex items-center justify-center bg-slate-100/80">
              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
