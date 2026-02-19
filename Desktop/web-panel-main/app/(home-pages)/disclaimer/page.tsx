"use client";

import React, { useEffect, useRef } from "react";
import Footer from "@/components/sub/footer";
import {
  ShieldCheck,
  AlertTriangle,
  Scale,
  EyeOff,
  Users,
  Ban,
  Database,
  CheckCircle2,
} from "lucide-react";

/* ================= BACKGROUND FORENSIC CANVAS ================= */

function ForensicBackground(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
    window.addEventListener("resize", resize);

    const GRID_SIZE = 32;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let phase = 0;
    let scrollOffset = 0;

    const onScroll = () => {
      if (prefersReducedMotion) return;
      scrollOffset = window.scrollY * 0.0006;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* ---------- MICRO GRID ---------- */
      ctx.strokeStyle = "rgba(16,185,129,0.03)";
      ctx.lineWidth = 1;

      for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      /* ---------- DIAGONAL AMBIENT LIGHT BANDS ---------- */
      phase += prefersReducedMotion ? 0.0002 : 0.0015;
      const effectivePhase = phase + scrollOffset;

      for (let i = -canvas.height; i < canvas.width * 2; i += 180) {
        const offset = Math.sin(effectivePhase + i * 0.002) * 120;

        const gradient = ctx.createLinearGradient(
          i + offset,
          0,
          i + canvas.height + offset,
          canvas.height
        );

        gradient.addColorStop(0, "rgba(16,185,129,0)");
        gradient.addColorStop(0.5, "rgba(16,185,129,0.06)");
        gradient.addColorStop(1, "rgba(16,185,129,0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 140;
        ctx.beginPath();
        ctx.moveTo(i + offset, 0);
        ctx.lineTo(i + canvas.height + offset, canvas.height);
        ctx.stroke();
      }

      requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-[#020617]"
    />
  );
}

/* ================= PAGE ================= */

export default function DisclaimerPage(): JSX.Element {
  return (
    <div className="relative min-h-screen text-slate-200">
      <ForensicBackground />

      {/* SECTION ANIMATION STYLES (ADDED ONLY) */}
      <style jsx>{`
        @media (prefers-reduced-motion: no-preference) {
          .section-animate {
            animation: fadeUp 0.8s ease-out both;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(14px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-6 py-20 space-y-16">
        {/* LOGO / HEADER */}
        <header className="space-y-6 section-animate">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl border border-emerald-500/40 flex items-center justify-center bg-emerald-500/10">
              <ShieldCheck className="text-emerald-400 h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-emerald-400">
                Disclaimer
              </h1>
              <p className="text-slate-400 text-lg mt-1">
                Please read this disclaimer carefully before using our Services.
              </p>
            </div>
          </div>
        </header>

        {/* INTRO */}
        <section className="text-lg leading-relaxed border-l-2 border-emerald-500/30 pl-6 section-animate">
          <p>
            Welcome to{" "}
            <strong className="text-emerald-500">
              Scaninfoga Solutions Pvt. Ltd.
            </strong>{" "}
            ("Scaninfoga", "we", "our", "us"). By accessing or using our website,
            platforms, dashboards, APIs, tools, or services (collectively, the
            "Services"), you acknowledge that you have read, understood, and
            agreed to this Disclaimer.
          </p>
        </section>

        {/* SECTION TEMPLATE */}
        {[ 
          {
            icon: <Database />,
            title: "1. Nature of Information Provided",
            content: (
              <>
                <p>
                  Scaninfoga Solutions Pvt. Ltd. provides{" "}
                  <strong>
                    intelligence-based information, analytical insights, and
                    risk indicators
                  </strong>{" "}
                  derived from{" "}
                  <strong>
                    lawfully obtained, publicly available, licensed,
                    partner-provided, and user-submitted sources
                  </strong>
                  .
                </p>
                <ul className="list-disc list-inside space-y-2 mt-3">
                  <li>Collected through lawful and ethical means</li>
                  <li>
                    Processed using verification, correlation, and validation
                    mechanisms
                  </li>
                  <li>
                    Presented for informational, analytical, and preventive
                    purposes only
                  </li>
                </ul>
                <p className="mt-3">
                  Absolute accuracy, completeness, or real-time correctness
                  cannot be guaranteed.
                </p>
              </>
            ),
          },
          {
            icon: <CheckCircle2 />,
            title: "2. Verification & Accuracy Disclaimer",
            content: (
              <>
                <ul className="list-disc list-inside space-y-2">
                  <li>Information may be incomplete or outdated</li>
                  <li>Some data relies on third-party sources</li>
                  <li>
                    Risk scores and flags are probabilistic assessments
                  </li>
                </ul>
                <p className="mt-3">
                  Scaninfoga does not certify or guarantee error-free data.
                </p>
              </>
            ),
          },
          {
            icon: <Scale />,
            title: "3. No Accusation or Legal Determination",
            content: (
              <>
                <ul className="list-disc list-inside space-y-2">
                  <li>No accusation or confirmation of criminal activity</li>
                  <li>No implication of guilt or liability</li>
                  <li>
                    Scaninfoga is not a law-enforcement or judicial authority
                  </li>
                </ul>
              </>
            ),
          },
          {
            icon: <AlertTriangle />,
            title: "4. Use at Your Own Risk",
            content: (
              <>
                <ul className="list-disc list-inside space-y-2">
                  <li>Decisions based on platform data</li>
                  <li>Indirect or consequential damages</li>
                  <li>Misuse or unauthorized access</li>
                </ul>
              </>
            ),
          },
          {
            icon: <Users />,
            title: "5. Intended Users",
            content: (
              <>
                <ul className="list-disc list-inside space-y-2">
                  <li>Preventive awareness seekers</li>
                  <li>Risk and compliance teams</li>
                  <li>Authorized investigators</li>
                </ul>
              </>
            ),
          },
          {
            icon: <Ban />,
            title: "6. Prohibited Use",
            content: (
              <>
                <ul className="list-disc list-inside space-y-2">
                  <li>Harassment, defamation, or stalking</li>
                  <li>Discrimination or profiling</li>
                  <li>Vigilantism or unlawful surveillance</li>
                </ul>
              </>
            ),
          },
          {
            icon: <EyeOff />,
            title: "7. Third-Party Content",
            content: (
              <>
                <ul className="list-disc list-inside space-y-2">
                  <li>No control over third-party accuracy</li>
                  <li>No responsibility for third-party actions</li>
                  <li>Provided strictly “as is”</li>
                </ul>
              </>
            ),
          },
        ].map((section, idx) => (
          <section
            key={idx}
            className="space-y-4 bg-slate-900/30 border border-slate-800 rounded-xl p-6 section-animate"
          >
            <h2 className="text-2xl font-semibold text-emerald-300 flex items-center gap-3">
              <span className="text-emerald-400">{section.icon}</span>
              {section.title}
            </h2>
            <div className="leading-relaxed text-slate-300">
              {section.content}
            </div>
          </section>
        ))}

        {/* SECTION 8 */}
        <section className="space-y-4 bg-emerald-500/5 border border-emerald-500/30 rounded-xl p-6 section-animate">
          <h2 className="text-2xl font-semibold text-emerald-300 flex items-center gap-3">
            <ShieldCheck className="text-emerald-400" />
            8. Compliance & Cooperation
          </h2>
          <p className="leading-relaxed">
            Scaninfoga Solutions Pvt. Ltd. operates in alignment with applicable{" "}
            <strong>Indian IT laws and data protection principles</strong>.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
  <br />
  
}
