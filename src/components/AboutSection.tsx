"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const values = [
  {
    icon: "⚖️",
    title: "Integrity First",
    desc: "Transparent governance with no hidden agendas — always accountable to you.",
  },
  {
    icon: "🏘️",
    title: "Community Driven",
    desc: "Every policy decision shaped by listening to residents, families, and local businesses.",
  },
  {
    icon: "⚡",
    title: "Action Over Words",
    desc: "A proven track record of delivering tangible results — not just promises.",
  },
];

const timeline = [
  { year: "2012", event: "Founded local Community Watch programme" },
  { year: "2015", event: "Led the Youth Skills Initiative — 400+ young people employed" },
  { year: "2018", event: "Negotiated investment securing 200 new local jobs" },
  { year: "2021", event: "Reduced anti-social behaviour by 38% with new policing partnership" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{ background: "var(--navy)", paddingTop: "80px", paddingBottom: "0", position: "relative" }}
    >
      {/* Cyan top rule */}
      <div style={{ height: "4px", background: "var(--cyan)", width: "100%", position: "absolute", top: 0 }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px" }}>
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}
        >
          <div style={{ width: "40px", height: "4px", background: "var(--cyan)" }} />
          <span style={{
            color: "var(--cyan)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}>
            About the Candidate
          </span>
        </motion.div>

        {/* Two-column layout */}
        <div className="contact-grid" style={{ alignItems: "start" }}>

          {/* Left — text column */}
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                textTransform: "uppercase",
                color: "white",
                fontSize: "clamp(32px, 4vw, 52px)",
                lineHeight: 0.97,
                letterSpacing: "-0.01em",
                marginBottom: "24px",
              }}
            >
              BORN HERE.<br />
              <span style={{ color: "var(--cyan)" }}>BUILT HERE.</span><br />
              FIGHTING FOR HERE.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px", lineHeight: 1.65, marginBottom: "16px" }}
            >
              Yair Cohen grew up in this community. For 25 years he has fought for
              justice as the UK&apos;s leading Internet Lawyer, helping thousands of
              ordinary people stand up against powerful interests.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={3}
              style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px", lineHeight: 1.65, marginBottom: "40px" }}
            >
              As your councillor, Yair will bring that same tireless energy to
              the council chamber — listening hard, acting fast, and always putting
              residents first.
            </motion.p>

            {/* Values — solid left-border blocks */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  custom={4 + i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    padding: "16px 20px",
                    background: "rgba(255,255,255,0.04)",
                    borderLeft: "4px solid var(--cyan)",
                  }}
                >
                  <span style={{ fontSize: "20px", flexShrink: 0, lineHeight: 1.4 }}>{v.icon}</span>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "14px", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {v.title}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "13px", lineHeight: 1.5 }}>
                      {v.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — photo + timeline */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Candidate photo */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              className="about-photo-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/yair-ai-campaign.png"
                alt="Yair Cohen"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
              />
              {/* Name overlay at bottom */}
              <div style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                background: "linear-gradient(to top, rgba(10,22,40,0.95) 0%, transparent 100%)",
                padding: "32px 24px 20px",
              }}>
                <div style={{ color: "var(--cyan)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>
                  Reform UK Candidate
                </div>
                <div style={{ color: "white", fontSize: "22px", fontWeight: 800, fontFamily: "var(--font-heading)", textTransform: "uppercase" }}>
                  Yair Cohen
                </div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px" }}>Local Council Candidate</div>
              </div>
            </motion.div>

            {/* Track record — solid block */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              style={{ background: "#0d1e35", padding: "28px 24px" }}
            >
              <h3 style={{ color: "white", fontWeight: 700, fontSize: "13px", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "20px" }}>
                Track Record
              </h3>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {timeline.map((item, i) => (
                  <div
                    key={item.year}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                      padding: "14px 0",
                      borderBottom: i < timeline.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                    }}
                  >
                    <div style={{
                      flexShrink: 0,
                      background: "var(--cyan)",
                      color: "white",
                      fontSize: "11px",
                      fontWeight: 800,
                      padding: "4px 8px",
                      letterSpacing: "0.04em",
                      minWidth: "46px",
                      textAlign: "center",
                    }}>
                      {item.year}
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", lineHeight: 1.5, margin: 0 }}>
                      {item.event}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
