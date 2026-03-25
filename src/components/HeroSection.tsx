"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "25+", label: "Years in Law" },
  { value: "3K+", label: "Residents Supported" },
  { value: "94%", label: "Issue Resolution" },
  { value: "#1", label: "Internet Lawyer UK" },
];

export default function HeroSection() {
  return (
    <section id="hero" className="hero-wrap">
      {/* Reform cyan accent stripe at very top */}
      <div style={{ height: "5px", background: "var(--cyan)", width: "100%", position: "relative", zIndex: 3, flexShrink: 0 }} />

      <div className="hero-body">
        {/* Candidate photo panel — right side on desktop, faded bg on mobile */}
        <div className="hero-photo-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/yair-ai-campaign.png"
            alt="Yair Cohen — Reform UK Candidate"
          />
          <div className="hero-photo-overlay-mobile" />
        </div>

        {/* Hero content — left column */}
        <div className="hero-content">
          {/* Party label badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--cyan)",
              padding: "7px 16px",
              marginBottom: "28px",
              width: "fit-content",
            }}
          >
            <span style={{
              color: "white",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}>
              Reform UK — Local Council Candidate
            </span>
          </motion.div>

          {/* Main headline — massive, uppercase, bold */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              textTransform: "uppercase",
              color: "white",
              fontSize: "clamp(44px, 6.5vw, 90px)",
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
              marginBottom: "24px",
            }}
          >
            COMMON SENSE<br />
            <span style={{ color: "var(--cyan)" }}>FOR OUR</span><br />
            COUNCIL.
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            style={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "clamp(15px, 1.8vw, 19px)",
              lineHeight: 1.55,
              maxWidth: "460px",
              marginBottom: "36px",
            }}
          >
            Yair Cohen — 25 years fighting for justice as the UK&apos;s leading
            Internet Lawyer. Now fighting for your community.{" "}
            <strong style={{ color: "white" }}>Tackling crime. No nonsense.</strong>
          </motion.p>

          {/* CTA buttons — hard-edged, no border-radius */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.45 }}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}
          >
            <a
              href="#contact"
              style={{
                background: "var(--cyan)",
                color: "white",
                padding: "14px 34px",
                fontWeight: 700,
                fontSize: "12px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-block",
                transition: "background 0.18s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--cyan-dark)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--cyan)")}
            >
              Join the Campaign
            </a>
            <a
              href="#about"
              style={{
                background: "transparent",
                color: "white",
                padding: "14px 34px",
                fontWeight: 700,
                fontSize: "12px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-block",
                border: "2px solid rgba(255,255,255,0.3)",
                transition: "border-color 0.18s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.65)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)")}
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </div>

      {/* Stats bar — solid bottom strip */}
      <div className="hero-stats">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="hero-stat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.08, duration: 0.35 }}
          >
            <div style={{ color: "var(--cyan)", fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 800, lineHeight: 1, fontFamily: "var(--font-heading)" }}>
              {stat.value}
            </div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "10px", marginTop: "5px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
