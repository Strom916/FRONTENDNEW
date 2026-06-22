"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        paddingTop: "120px",
        paddingBottom: "80px",
        width: "100%",
      }}
    >
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "32px",
        }}
      >
        <div style={{ height: "1px", width: "48px", background: "linear-gradient(to right, transparent, rgba(0,255,255,0.6))" }} />
        <span style={{ fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(0,255,255,0.8)", fontWeight: 500 }}>
          The Future of Intelligence
        </span>
        <div style={{ height: "1px", width: "48px", background: "linear-gradient(to left, transparent, rgba(0,255,255,0.6))" }} />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        style={{
          fontSize: "clamp(64px, 11vw, 140px)",
          fontWeight: 900,
          lineHeight: 1,
          marginBottom: "24px",
          background: "linear-gradient(90deg, #22d3ee 0%, #60a5fa 50%, #d946ef 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 0 60px rgba(0,255,255,0.3))",
          letterSpacing: "-2px",
        }}
      >
        STROM AI
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          fontSize: "20px",
          color: "#9ca3af",
          marginBottom: "48px",
          letterSpacing: "0.2em",
          fontWeight: 300,
        }}
      >
        Private • Fast • Unlimited
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        style={{ display: "flex", gap: "24px" }}
      >
        <button
          style={{
            padding: "18px 48px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #06b6d4, #22d3ee)",
            boxShadow: "0 0 50px rgba(0,255,255,0.5)",
            color: "#000",
            fontWeight: 700,
            fontSize: "18px",
            border: "none",
            cursor: "pointer",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.transform = "scale(1.05)";
            (e.target as HTMLButtonElement).style.boxShadow = "0 0 80px rgba(0,255,255,0.7)";
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.transform = "scale(1)";
            (e.target as HTMLButtonElement).style.boxShadow = "0 0 50px rgba(0,255,255,0.5)";
          }}
        >
          Start Chat →
        </button>

        <button
          style={{
            padding: "18px 48px",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.25)",
            background: "rgba(255,255,255,0.05)",
            color: "#fff",
            fontWeight: 600,
            fontSize: "18px",
            cursor: "pointer",
            backdropFilter: "blur(8px)",
            transition: "background 0.2s, border-color 0.2s",
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.background = "rgba(255,255,255,0.1)";
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
          }}
        >
          Explore
        </button>
      </motion.div>
    </section>
  );
}
