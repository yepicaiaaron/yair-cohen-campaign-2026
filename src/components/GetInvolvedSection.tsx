"use client";

import { useRef, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const ways = [
  {
    number: "1",
    title: "Vote on Election Day",
    desc: "The single most powerful thing you can do. Make sure you're registered and ready.",
    cta: "Check your registration →",
  },
  {
    number: "2",
    title: "Volunteer Your Time",
    desc: "Help canvass, deliver leaflets, or staff community events. Every hour counts.",
    cta: "Sign up to volunteer →",
  },
  {
    number: "3",
    title: "Spread the Word",
    desc: "Share Yair's platform with friends, family, and neighbours. Word of mouth wins elections.",
    cta: "Share on social →",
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

export default function GetInvolvedSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState({ name: "", email: "", message: "", sent: false, sending: false });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState((s) => ({ ...s, sending: true }));
    setTimeout(() => {
      setFormState((s) => ({ ...s, sending: false, sent: true }));
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ background: "var(--navy)", padding: "80px 0", position: "relative" }}
    >
      {/* Cyan top accent */}
      <div style={{ height: "4px", background: "var(--cyan)", width: "100%", position: "absolute", top: 0 }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <div style={{ marginBottom: "56px" }}>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}
          >
            <div style={{ width: "40px", height: "4px", background: "var(--cyan)" }} />
            <span style={{ color: "var(--cyan)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Get Involved
            </span>
          </motion.div>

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
              fontSize: "clamp(32px, 4.5vw, 60px)",
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
              marginBottom: "16px",
            }}
          >
            CHANGE STARTS<br />
            <span style={{ color: "var(--cyan)" }}>WITH YOU</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={2}
            style={{ color: "rgba(255,255,255,0.5)", fontSize: "16px", maxWidth: "480px" }}
          >
            A councillor is only as powerful as the community behind them.
            Here&apos;s how you can make this campaign unstoppable.
          </motion.p>
        </div>

        {/* Ways to help — solid numbered blocks */}
        <div className="ways-grid" style={{ marginBottom: "64px" }}>
          {ways.map((way, i) => (
            <motion.a
              key={way.title}
              href="#contact"
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={3 + i}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "28px 24px",
                background: "#0d1e35",
                textDecoration: "none",
                borderTop: "4px solid var(--cyan)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#102236")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#0d1e35")}
            >
              <div style={{ color: "var(--cyan)", fontSize: "36px", fontWeight: 800, lineHeight: 1, fontFamily: "var(--font-heading)", marginBottom: "16px" }}>
                {way.number}
              </div>
              <h3 style={{ color: "white", fontWeight: 700, fontSize: "16px", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                {way.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.6, flexGrow: 1, marginBottom: "16px" }}>
                {way.desc}
              </p>
              <span style={{ color: "var(--cyan)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em" }}>
                {way.cta}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Contact form + info */}
        <div className="contact-grid" style={{ alignItems: "start" }}>
          {/* Left — form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={6}
          >
            <h3 style={{ color: "white", fontWeight: 700, fontSize: "20px", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "8px" }}>
              Send a Message
            </h3>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", marginBottom: "28px" }}>
              A question, a concern, or just want to say you&apos;re with us? Yair reads every message.
            </p>

            {formState.sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ padding: "32px", background: "rgba(0,190,218,0.08)", borderLeft: "4px solid var(--cyan)", textAlign: "center" }}
              >
                <div style={{ color: "var(--cyan)", fontSize: "32px", marginBottom: "12px" }}>✓</div>
                <h4 style={{ color: "white", fontWeight: 700, fontSize: "18px", marginBottom: "8px" }}>Message Received!</h4>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px" }}>
                  Thank you for reaching out. Yair or a member of the team will be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#0d1e35",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "white",
                      fontSize: "14px",
                      outline: "none",
                      boxSizing: "border-box",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--cyan)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#0d1e35",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "white",
                      fontSize: "14px",
                      outline: "none",
                      boxSizing: "border-box",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--cyan)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      background: "#0d1e35",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "white",
                      fontSize: "14px",
                      outline: "none",
                      resize: "none",
                      boxSizing: "border-box",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--cyan)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
                    placeholder="Share your thoughts, questions, or how you'd like to help…"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formState.sending}
                  style={{
                    padding: "14px",
                    background: formState.sending ? "rgba(0,190,218,0.6)" : "var(--cyan)",
                    color: "white",
                    fontWeight: 700,
                    fontSize: "12px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    border: "none",
                    cursor: formState.sending ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    transition: "background 0.2s",
                  }}
                >
                  {formState.sending ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right — contact info */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={7}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {/* Campaign HQ */}
            <div style={{ background: "#0d1e35", padding: "28px 24px", borderTop: "4px solid var(--cyan)" }}>
              <h4 style={{ color: "white", fontWeight: 700, fontSize: "13px", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "20px" }}>
                Campaign HQ
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  { icon: "📍", label: "42 High Street, Local Ward" },
                  { icon: "📞", label: "07700 900 123" },
                  { icon: "✉️", label: "yair@cohenforcouncil.org" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontSize: "16px" }}>{item.icon}</span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px" }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote card */}
            <div style={{ background: "rgba(0,190,218,0.08)", borderLeft: "4px solid var(--cyan)", padding: "24px" }}>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", lineHeight: 1.65, fontStyle: "italic", marginBottom: "16px" }}>
                &ldquo;I&apos;ve knocked on over 1,200 doors in this ward. I know what residents want — and I&apos;m determined to deliver it. Let&apos;s do this together.&rdquo;
              </p>
              <div style={{ color: "var(--cyan)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Yair Cohen
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px", marginTop: "2px" }}>
                Reform UK Candidate
              </div>
            </div>

            {/* Supporter count */}
            <div style={{ background: "#0d1e35", padding: "28px 24px", textAlign: "center", borderTop: "4px solid var(--cyan)" }}>
              <div style={{ color: "var(--cyan)", fontSize: "52px", fontWeight: 800, lineHeight: 1, fontFamily: "var(--font-heading)", marginBottom: "8px" }}>
                847
              </div>
              <div style={{ color: "white", fontWeight: 600, fontSize: "14px", marginBottom: "4px" }}>
                Residents Have Signed Up
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px" }}>
                Be number 848 →
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
