"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Footer from "@/components/sub/footer";
import {
  Brain,
  Rocket,
  Globe,
  ShieldCheck,
  TrendingUp,
  Users,
  Search,
  Bug,
  Code,
  Palette,
  BarChart3,
  FlaskConical,
  Briefcase,
  ListChecks,
  Mail,
  Building2,
} from "lucide-react";

/* ================= INTELLIGENCE FIELD BACKGROUND ================= */

function IntelligenceFieldBackground(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const nodes = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));

    let animationId: number;

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.strokeStyle = `rgba(16,185,129,${
              0.12 * (1 - dist / 140)
            })`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(16,185,129,0.35)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}

/* ================= DATA CARD ================= */

const DataCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{
      scale: 1.04,
      boxShadow: "0 0 80px rgba(16,185,129,0.45)",
    }}
    viewport={{ once: true }}
    transition={{ duration: 0.55, ease: "easeOut" }}
    className="
      relative z-10
      bg-[#020617]/90
      border border-emerald-400/30
      rounded-2xl
      p-10
      space-y-6
      backdrop-blur-xl
      shadow-[0_0_50px_rgba(16,185,129,0.25)]
    "
  >
    <h2 className="text-3xl font-semibold text-emerald-400 tracking-wide">
      {title}
    </h2>
    <div className="text-lg md:text-xl text-slate-200 leading-relaxed space-y-3">
      {children}
    </div>
  </motion.div>
);

/* ================= PAGE ================= */

export default function CareersPage(): JSX.Element {
  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200 overflow-hidden">

      <IntelligenceFieldBackground />

      {/* HEX LATTICE OVERLAY */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(16,185,129,0.35) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-28 space-y-24">

      <motion.h1
  className="
    relative
    text-6xl
    font-extrabold
    text-emerald-500
    tracking-tight
  "
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  }}
>
  {/* LETTER-BY-LETTER INTELLIGENCE REVEAL */}
  {"Build the Future of Intelligence with Us".split("").map((char, i) => (
    <motion.span
      key={i}
      className="inline-block"
      variants={{
        hidden: {
          opacity: 0,
          y: 18,
          filter: "blur(6px)",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        },
      }}
      transition={{
        duration: 0.45,
        ease: "easeOut",
      }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  ))}

  {/* SIGNAL ANALYSIS UNDERLINE */}
  <motion.div
    className="
      absolute
      left-0
      -bottom-4
      h-[2px]
      w-full
      bg-gradient-to-r
      from-transparent
      via-emerald-400
      to-transparent
    "
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{
      delay: 1.6,
      duration: 1.2,
      ease: "easeInOut",
    }}
  />
</motion.h1>


        {/* ABOUT */}
        <DataCard title="About Scaninfoga">
          <p>
            At Scaninfoga Solutions Pvt. Ltd., we are redefining how intelligence,
            OSINT, and digital investigations empower businesses, law enforcement
            partners, and enterprises. If you are passionate about technology,
            data, cybersecurity, and investigation-driven problem solving, this
            is where your career accelerates.
          </p>
        </DataCard>

        {/* WHY JOIN */}
        <DataCard title="Why Join Scaninfoga">
          <ul className="space-y-3">
            <li className="flex gap-3"><Brain className="text-emerald-400" /> Work on Real-World Intelligence Problems</li>
            <li className="flex gap-3"><Rocket className="text-emerald-400" /> High-Impact Products</li>
            <li className="flex gap-3"><Globe className="text-emerald-400" /> Fast-Growing Intelligence Company</li>
            <li className="flex gap-3"><ShieldCheck className="text-emerald-400" /> Ethical & Lawful Intelligence</li>
            <li className="flex gap-3"><TrendingUp className="text-emerald-400" /> Career Growth</li>
          </ul>
        </DataCard>

        {/* WORK CULTURE */}
        <DataCard title="Our Work Culture">
          <ul className="space-y-2">
            <li className="flex gap-3"><Users className="text-emerald-400" /> Innovation-driven and research-oriented</li>
            <li className="flex gap-3"><Users className="text-emerald-400" /> Transparent communication and ownership mindset</li>
            <li className="flex gap-3"><ShieldCheck className="text-emerald-400" /> Security, privacy, and ethics at the core</li>
            <li className="flex gap-3"><Briefcase className="text-emerald-400" /> Remote-friendly with flexible working hours</li>
            <li className="flex gap-3"><TrendingUp className="text-emerald-400" /> Continuous learning through real case scenarios</li>
          </ul>
        </DataCard>

        {/* ROLES */}
        <DataCard title="Open Career Opportunities">
          <p className="flex gap-3"><Search className="text-emerald-400" /> OSINT Analyst</p>
          <p className="flex gap-3"><Bug className="text-emerald-400" /> Cybersecurity / Threat Intelligence Analyst</p>
          <p className="flex gap-3"><Code className="text-emerald-400" /> Backend / Full-Stack Developer</p>
          <p className="flex gap-3"><Palette className="text-emerald-400" /> UI/UX & Frontend Developer</p>
          <p className="flex gap-3"><BarChart3 className="text-emerald-400" /> Sales & Business Development (B2B)</p>
          <p className="flex gap-3"><FlaskConical className="text-emerald-400" /> Research Intern / Intelligence Intern</p>
        </DataCard>

        {/* CAREER PATH */}
        <DataCard title="Career Growth Path">
          <p>Intern → Analyst → Senior Analyst → Lead Investigator</p>
          <p>Developer → Senior Developer → Architect → Tech Lead</p>
          <p>Sales Executive → Manager → Head of Business Development</p>
          <p className="text-emerald-400 font-medium">
            We promote from within and invest heavily in skill development.
          </p>
        </DataCard>

        {/* BENEFITS */}
        <DataCard title="Benefits & Perks">
          <ul className="space-y-2">
            <li>Competitive salary packages</li>
            <li>Performance-based incentives</li>
            <li>Certification & training support</li>
            <li>Flexible work hours</li>
            <li>Opportunity to work on national & international cases</li>
          </ul>
        </DataCard>

        {/* HIRING */}
        <DataCard title="Hiring Process">
          <p className="flex gap-3"><ListChecks className="text-emerald-400" /> Resume Screening</p>
          <p className="flex gap-3"><ListChecks className="text-emerald-400" /> Technical / Skill Assessment</p>
          <p className="flex gap-3"><ListChecks className="text-emerald-400" /> Interview with Domain Expert</p>
          <p className="flex gap-3"><ListChecks className="text-emerald-400" /> Final HR Discussion</p>
        </DataCard>

        {/* APPLY */}
        <DataCard title="Join Our Mission">
          <p>
            Be part of a team that transforms raw data into actionable
            intelligence.
          </p>
          <p className="flex items-center gap-2 text-emerald-400 font-medium">
            <Mail /> careers@scaninfoga.com
          </p>
          <p className="flex items-center gap-2">
            <Building2 className="text-emerald-400" />
            Scaninfoga Solutions Pvt. Ltd.
          </p>
        </DataCard>

      </div>

      <Footer />
    </div>
  );
}
