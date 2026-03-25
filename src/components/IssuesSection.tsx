"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence, type Variants } from "framer-motion";

const issues = [
  {
    id: "crime",
    number: "01",
    title: "TACKLING CRIME",
    subtitle: "Building a ward where families feel safe — day and night.",
    statValue: "-38%",
    statLabel: "Anti-Social Behaviour",
    plans: [
      "Fund 4 dedicated neighbourhood policing officers",
      "Install smart CCTV on 20 known hotspot locations",
      "Launch 'Safe Streets' late-night outreach programme",
      "Establish a Crime Reduction Partnership with local businesses",
      "Create 24/7 anonymous tip line to local commander",
    ],
    quote: "Crime isn't inevitable — it's a failure of investment and attention. I've seen what targeted action can do, and I'll bring that focus to the whole ward.",
  },
  {
    id: "youth",
    number: "02",
    title: "SOLVING YOUTH UNEMPLOYMENT",
    subtitle: "Every young person in our ward deserves a real shot at success.",
    statValue: "400+",
    statLabel: "Youth Jobs Created",
    plans: [
      "Partner with 50 local employers for guaranteed apprenticeships",
      "Open a Skills Hub — free training in tech, trades, and business",
      "Launch 'First Step' paid internship scheme for 16–25 year olds",
      "Work with schools on career pathways from Year 9 onwards",
      "Secure council grants for youth-led micro-business start-ups",
    ],
    quote: "When young people have purpose, crime drops, mental health improves, and our whole community thrives. This is the smartest investment we can make.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

function IssueCard({ issue, index }: { issue: (typeof issues)[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={index}
      style={{ background: "#0d1e35", cursor: "pointer", position: "relative" }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Cyan top accent */}
      <div style={{ height: "4px", background: "var(--cyan)" }} />

      <div style={{ padding: "32px" }}>
        {/* Issue number + title */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
          <span style={{ color: "var(--cyan)", fontSize: "11px", fontWeight: 800, letterSpacing: "0.18em" }}>
            PRIORITY {issue.number}
          </span>
          <span style={{ color: "rgba(255,255,255,0.1)", fontSize: "48px", fontWeight: 800, lineHeight: 1, fontFamily: "var(--font-heading)" }}>
            {issue.number}
          </span>
        </div>

        <h3 style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 800,
          textTransform: "uppercase",
          color: "white",
          fontSize: "clamp(22px, 2.5vw, 32px)",
          lineHeight: 1,
          letterSpacing: "-0.01em",
          marginBottom: "12px",
        }}>
          {issue.title}
        </h3>

        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: 1.55, marginBottom: "24px" }}>
          {issue.subtitle}
        </p>

        {/* Key stat */}
        <div style={{ padding: "16px 20px", background: "rgba(0,190,218,0.08)", borderLeft: "4px solid var(--cyan)", marginBottom: "24px" }}>
          <div style={{ color: "var(--cyan)", fontSize: "32px", fontWeight: 800, lineHeight: 1, fontFamily: "var(--font-heading)" }}>
            {issue.statValue}
          </div>
          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {issue.statLabel}
          </div>
        </div>

        {/* Expand toggle */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--cyan)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
          aria-expanded={expanded}
        >
          {expanded ? "Hide Plan" : "See the Full Plan"}
          <motion.svg
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            width="14" height="14"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </motion.svg>
        </button>

        {/* Expanded plan */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <h4 style={{ color: "white", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "16px" }}>
                  5-Point Action Plan
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {issue.plans.map((plan, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.25 }}
                      style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}
                    >
                      <span style={{
                        flexShrink: 0,
                        width: "22px", height: "22px",
                        background: "var(--cyan)",
                        color: "white",
                        fontSize: "11px",
                        fontWeight: 800,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {i + 1}
                      </span>
                      <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.55 }}>{plan}</span>
                    </motion.li>
                  ))}
                </ul>
                <blockquote style={{
                  borderLeft: "3px solid var(--cyan)",
                  paddingLeft: "16px",
                  margin: 0,
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "13px",
                  lineHeight: 1.6,
                  fontStyle: "italic",
                }}>
                  &ldquo;{issue.quote}&rdquo;
                </blockquote>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function IssuesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section
      id="issues"
      style={{ background: "var(--navy-deep)", padding: "80px 0", position: "relative" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <div ref={headerRef} style={{ marginBottom: "48px" }}>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={headerInView ? "visible" : "hidden"}
            style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}
          >
            <div style={{ width: "40px", height: "4px", background: "var(--cyan)" }} />
            <span style={{ color: "var(--cyan)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              What I Stand For
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate={headerInView ? "visible" : "hidden"}
            custom={1}
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              textTransform: "uppercase",
              color: "white",
              fontSize: "clamp(32px, 4.5vw, 60px)",
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
              marginBottom: "16px",
            }}
          >
            THE ISSUES THAT<br />
            <span style={{ color: "var(--cyan)" }}>MATTER MOST</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={headerInView ? "visible" : "hidden"}
            custom={2}
            style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", maxWidth: "520px" }}
          >
            Two issues, two clear plans, one commitment — to make our ward a place
            where every resident can thrive. Tap each card to see the full action plan.
          </motion.p>
        </div>

        {/* Issue Cards */}
        <div className="issues-grid">
          {issues.map((issue, i) => (
            <IssueCard key={issue.id} issue={issue} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          style={{ marginTop: "48px", paddingTop: "40px", borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "16px" }}>
            Agree these issues need action?{" "}
            <a
              href="#contact"
              style={{ color: "var(--cyan)", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              Join the campaign →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
