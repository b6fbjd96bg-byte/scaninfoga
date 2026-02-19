'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  FileText,
  Car,
  BadgeInfo,
  Building2,
  Mail,
  User,
  Globe,
} from 'lucide-react';
import Footer from './footer';

/* ================= CONSTANTS ================= */

const BASE_COLOR_DARK = '#000a12';
const EMERALD_RGB_A = 'rgba(16, 185, 129, ';

const CARD_WIDTH = 480;
const SIDE_SAFE_GAP = CARD_WIDTH / 2 + 120;

/* ================= TYPES ================= */

type Particle = {
  x: number;
  y: number;
  z: number;
  speed: number;
  r: number;
  length: number;
};

type Tool = {
  id: string;
  name: string;
  icon: JSX.Element;
  images: string[];
  description: string[];
};

/* ================= BACKGROUND CANVAS ================= */

function BackgroundCanvas(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles: Particle[] = Array.from({ length: 240 }, () => {
      const z = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        z,
        speed: 2 + z * 6,
        r: 1 + z * 0.6,
        length: 12 + z * 24,
      };
    });

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);

    const animate = () => {
      ctx.fillStyle = `${BASE_COLOR_DARK}d0`;
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        p.y += p.speed;
        if (p.y > h) {
          p.y = -p.length;
          p.x = Math.random() * w;
        }

        ctx.strokeStyle = `${EMERALD_RGB_A}${0.4 + p.z * 0.6})`;
        ctx.lineWidth = p.r;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x, p.y - p.length);
        ctx.stroke();
      }

      requestAnimationFrame(animate);
    };

    animate();
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
/* TOOL DATA  */

const tools: Tool[] = [
  {
    id: 'number-trace',
    name: 'Mobile Network Forensics',
    icon: <Smartphone className="h-12 w-12 text-emerald-400" />,
    images: [
      '/images/Aadhar.png',
      '/images/call log.jpg',
      '/images/smartphone-removebg-preview.png',
      '/images/mobile_upload.png',
      '/images/mobile_2.png',
      '/images/mobile with magnifier.jpg',
      '/images/mobile_anim.png',
      '/images/mobile_data.png',
      '/images/mobile_deepfake.png',
      '/images/mobile_red.png',
      '/images/mobile_sim.png',
      '/images/mobile_sms_bomb.png',
      '/images/mobile_web.png',
      '/images/mobile_3.png',
      '/images/mobile_4.png',
      '/images/mobile_5.png'
      
      
    ],
    description: [
      'Extract full identity, SIM registration, and telecom-level history.',
      'Verify linked phone numbers and service provider details.',
      'Conduct comprehensive call and SMS log analysis.',
      'Identify and flag cellular fraud and identity theft patterns.',
      'Generate a court-admissible identity and usage report.',
    ],
  },
  {
    id: 'financial-trace',
    name: 'Digital Transaction Intelligence',
    icon: <FileText className="h-12 w-12 text-cyan-400" />,
    images: [
      '/images/digital_transaction-removebg-preview.png',
      '/images/Dark web.avif',
      '/images/digital_high velocity.png',
      '/images/digital_integration.png',
      '/images/digital_password.png',
      '/images/digital_reputation.png',
      '/images/digital_risk.png',
      '/images/digital_threats.png',
      '/images/digital_aleart-removebg-preview.png',
      '/images/digital_credit_card-removebg-preview.png',
      '/images/digital_fraud-removebg-preview.png',
      '/images/digital_rupees-removebg-preview.png',
      '/images/digital_1-removebg-preview.png'
      
    ],
    description: [
      'Integrate UPI and banking-linked financial intelligence.',
      'Real-time detection of suspicious and high-risk transactions.',
      'Trace linked accounts and money transfer networks.',
      'Provide granular financial risk and solvency assessments.',
    ],
  },
  {
    id: 'vehicle-trace',
    name: 'Automotive Records & Compliance',
    icon: <Car className="h-12 w-12 text-purple-400" />,
    images: [
      '/images/automotive_2-removebg-preview.png',
      '/images/automotive_3-removebg-preview.png',
      '/images/automotive_4.png',
      '/images/automotive_5.png',
      '/images/automotive_breach.png',
      '/images/automotive_car.png',
      '/images/automotive_engine.png',
      '/images/automotive_fingerprint-removebg-preview.png',
      '/images/automotive_flagging.png',
      '/images/automotive_insurance.png',
      '/images/automotive_licenceplate.jpg',
      '/images/automotive_ownership-removebg-preview.png',
      '/images/automotive_rc-removebg-preview.png',
      '/images/automotive_secure.jpg',
      '/images/automotive_traffic.png',
      '/images/automotive_usage.png'
    
    ],
    description: [
      'Retrieve Registration Certificate (RC) and ownership details.',
      'Lookup challans, fines, and historical violations.',
      'Access insurance and maintenance records.',
      'Flag misuse, theft, or compliance issues.',
    ],
  },
  {
    id: 'employee-info',
    name: 'Professional Due Diligence',
    icon: <BadgeInfo className="h-12 w-12 text-emerald-400" />,
    images: [
      '/images/proffesional_user.png',
      '/images/proffesional_id.png',
      '/images/proffesional_employemngt.png',
      '/images/proffesional_cv.png',
      '/images/phone_icon-removebg-preview.png',
      '/images/Pan Card.jpeg',
      '/images/Tor.png',
      '/images/professional_1.png',
      '/images/professional_2.png',
      '/images/professional_3.png',
      '/images/professional_4.png',
      '/images/professional_5.png',
      '/images/professional_6.png',
      '/images/professional_7.png',
      '/images/professional_8.png'
    ],
    description: [
      'Map job history and organizational affiliations.',
      'Validate current and past roles.',
      'Analyze career progression.',
      'Detect inconsistencies in declarations.',
    ],
  },
  {
    id: 'business-track',
    name: 'Corporate Entity Deep-Dive',
    icon: <Building2 className="h-12 w-12 text-blue-400" />,
    images: [
      '/images/corporate_governance.png',
      '/images/corporate_graph.png',
      '/images/corporate_gst.png',
      '/images/corporate_intelligence.png',
      '/images/corporate_profile.png',
      '/images/corporate_statement.png',
      '/images/Crypto.jpeg',
      '/images/corporate-penalties.png',
      '/images/corporate_distress.png',
      '/images/corporate_existance.png',
      '/images/corporate_financial.png',
      '/images/corporate_flings.png',
      '/images/corporate_official records.png',
      '/images/corporate_r2e.png',
      '/images/corportae_legal.png',
      '/images/corporate_1.png'
    ],
    description: [
      'Verify GST registration and business lookup.',
      'Extract company registration and director-level intelligence.',
      'Evaluate financial and regulatory status.',
    ],
  },
  {
    id: 'email-investigation',
    name: 'Email Exposure and Vetting',
    icon: <Mail className="h-12 w-12 text-pink-400" />,
    images: [
      '/images/Employee Verification.jpeg',
      '/images/email_abuse.png',
      '/images/email_compormise.png',
      '/images/email_cyber.png',
      '/images/email_detection.png',
      '/images/email_digital.png',
      '/images/email_leaks.png',
      '/images/email_plain.png',
      '/images/email_reputation.png',
      '/images/email_risk.png',
      '/images/email_sheild.png',
      '/images/email_spam.png',
      '/images/email_threats.png',
      '/images/email_virus.png',
      '/images/email_timelines.png',
      '/images/email_1-removebg-preview.png'
    ],
    description: [
      'Scan for breaches and exposure databases.',
      'Check spam and malicious activity blacklists.',
      'Identify linked digital accounts.',
    ],
  },
  {
    id: 'username-trace',
    name: 'Digital Alias Footprint Mapper',
    icon: <User className="h-12 w-12 text-emerald-300" />,
    images: [
      '/images/alias_connected.png',
      '/images/alias_mask.png',
      '/images/alias_search.png',
      '/images/AEPS.jpeg',
      '/images/google.png',
      '/images/alias_onsit.png',
      '/images/alias_centric.png',
      '/images/alias_discovery.png',
      '/images/alias_expansion.png',
      '/images/alias_footprint.png',
      '/images/alias_identity.png',
      '/images/alias_multi.png',
      '/images/alias_persona.png',
      '/images/alias_risk.png',
      '/images/alias_signal.png',
      '/images/alias_1.png'

    ],
    description: [
      'Discover accounts from usernames.',
      'Cross-platform correlation.',
      'Map full digital footprint.',
    ],
  },
  {
    id: 'ip-investigation',
    name: 'Network Geolocation & Threat Intel',
    icon: <Globe className="h-12 w-12 text-cyan-300" />,
    images: [
      '/images/network_globe.png',
      '/images/network_ip.png',
      '/images/network_map.png',
      '/images/network_sheild.png',
      '/images/netweok_vpn.png',
      '/images/FIR.jpeg',
      '/images/alias_onsit.png',
      '/images/network_asn.png',
      '/images/network_geo.png',
      '/images/network_Idk.png',
      '/images/network_location.png',
      '/images/network_pattern.png',
      '/images/network_spatial.png',
      '/images/network_threats.png',
      '/images/newtwrok_abuse.png'
    ],
    description: [
      'Pinpoint IP geolocation.',
      'Retrieve ISP and ASN.',
      'Scan threat databases.',
      'Detect VPNs and proxies.',
    ],
  },
];

/*  IMAGE CLUSTER  */

function ImageCluster({
  images,
  side,
}: {
  images: string[];
  side: 'left' | 'right';
}) {
  return (
    <div
      className="absolute top-1/2 -translate-y-1/2 grid grid-cols-2 gap-6 pointer-events-none"
      style={{
        left: side === 'left' ? `calc(50% - ${SIDE_SAFE_GAP}px - 260px)` : 'auto',
        right:
          side === 'right'
            ? `calc(50% - ${SIDE_SAFE_GAP}px - 260px)`
            : 'auto',
      }}
    >
      {images.slice(0, 8).map((src, i) => (
        <motion.img
          key={i}
          src={src}
          alt=""
          className="
            w-28 h-20 object-contain
            rounded-xl
            bg-black/40 backdrop-blur
            border border-emerald-400/30
            shadow-[0_20px_60px_rgba(0,0,0,0.85)]
          "
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* MAIN COMPONENT  */

export default function DigitalTools(): JSX.Element {
  const [active, setActive] = useState(0);
  const total = tools.length;

  const getPosition = (i: number) => {
    const angle = ((2 * Math.PI) / total) * (i - active);
    const radius = 300;
    const z = Math.cos(angle) * radius;
    const depth = (z / radius + 1) / 2;

    return {
      y: Math.sin(angle) * radius,
      z: z - (i === active ? 0 : 200),
      scale: 0.5 + depth * 0.5,
      blur: i === active ? 0 : (1 - depth) * 10,
      opacity: i === active ? 1 : 0.25 + depth * 0.5,
      rotateX: Math.sin(angle) * 25,
      zIndex: Math.round(depth * 100),
    };
  };

  const activeTool = tools[active];

  return (
    <>
      <section className="relative w-full min-h-screen pt-36 pb-32 overflow-hidden">
        <BackgroundCanvas />

        {/* LEFT IMAGE CLUSTER */}
        <ImageCluster images={activeTool.images} side="left" />

        {/* RIGHT IMAGE CLUSTER */}
        <ImageCluster images={activeTool.images.slice().reverse()} side="right" />

        <header className="z-20 text-center mb-12 px-4 relative">
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-4">
            ADVANCED CYBER INTELLIGENCE TOOLS
          </h1>
          <p className="text-slate-300 mx-auto text-lg max-w-3xl">
            Deploy our proprietary suite of forensic and data intelligence tools.
          </p>
        </header>

        <div className="relative h-[650px] flex items-center justify-center [perspective:2000px]">
          {tools.map((tool, i) => {
            const pos = getPosition(i);
            const isActive = i === active;

            return (
              <motion.div
                key={tool.id}
                className="absolute cursor-pointer"
                animate={pos}
                style={{
                  zIndex: pos.zIndex,
                  filter: `blur(${pos.blur}px)`,
                  opacity: pos.opacity,
                }}
                transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
                onClick={() =>
                  setActive(isActive ? (active + 1) % total : i)
                }
              >
                {/* TOOL CARD */}
                <div className="relative bg-gray-900/60 backdrop-blur-xl w-[480px] p-8 rounded-2xl border border-emerald-400/30 shadow-2xl">
                  {tool.icon}
                  <h3 className="mt-4 text-2xl font-bold text-emerald-400">
                    {tool.name}
                  </h3>

                  {isActive && (
                    <ul className="mt-4 text-slate-300 space-y-2 list-disc pl-5">
                      {tool.description.map((d, idx) => (
                        <li key={idx}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}