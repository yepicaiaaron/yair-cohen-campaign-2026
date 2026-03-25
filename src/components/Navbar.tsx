"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Campaign", href: "#campaign" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
          background: scrolled ? "rgba(10, 22, 40, 0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(18, 182, 207, 0.14)" : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>

            {/* Logo */}
            <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
              <div style={{
                width: "38px", height: "38px",
                background: "#12B6CF",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: "13px", letterSpacing: "0.02em" }}>YC</span>
              </div>
              <div>
                <div style={{ color: "white", fontWeight: 700, fontSize: "14px", letterSpacing: "0.08em", lineHeight: 1.1 }}>
                  YAIR COHEN
                </div>
                <div style={{ color: "#12B6CF", fontSize: "9px", letterSpacing: "0.18em", fontWeight: 600, lineHeight: 1, marginTop: "2px", textTransform: "uppercase" }}>
                  Reform Candidate
                </div>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex" style={{ alignItems: "center", gap: "40px" }}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#12B6CF")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                style={{
                  background: "#12B6CF",
                  color: "white",
                  padding: "10px 24px",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "background 0.2s, transform 0.15s",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#0fa5bc"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#12B6CF"; e.currentTarget.style.transform = "none"; }}
              >
                Vote Reform
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", display: "flex", flexDirection: "column", gap: "5px" }}
              aria-label="Toggle menu"
            >
              <span style={{ display: "block", width: "22px", height: "2px", background: menuOpen ? "#12B6CF" : "white", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
              <span style={{ display: "block", width: "22px", height: "2px", background: menuOpen ? "#12B6CF" : "white", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
              <span style={{ display: "block", width: "22px", height: "2px", background: menuOpen ? "#12B6CF" : "white", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: "72px",
              left: 0,
              right: 0,
              background: "rgba(10, 22, 40, 0.98)",
              backdropFilter: "blur(20px)",
              zIndex: 49,
              padding: "20px 32px 28px",
              borderBottom: "1px solid rgba(18, 182, 207, 0.15)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.85)",
                  textDecoration: "none",
                  fontSize: "16px",
                  fontWeight: 600,
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  letterSpacing: "0.04em",
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                marginTop: "20px",
                background: "#12B6CF",
                color: "white",
                textAlign: "center",
                padding: "14px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontSize: "12px",
                textDecoration: "none",
              }}
            >
              Vote Reform
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
