"use client";

import { motion } from "framer-motion";

export default function AnimatedPlanet() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      {/* Large Left Planet */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          left: "-250px",
          top: "80px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle at 40% 40%, rgba(6,182,212,0.20), rgba(59,130,246,0.10), transparent)",
          boxShadow: "0 0 200px rgba(0,255,255,.2)",
        }}
      />

      {/* Saturn Ring */}
      <div style={{
        position: "absolute",
        left: "-130px",
        top: "330px",
        width: "450px",
        height: "90px",
        borderRadius: "50%",
        border: "1px solid rgba(0,255,255,.20)",
        transform: "rotate(20deg)",
      }} />

      {/* Small Top Right Planet */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          right: "140px",
          top: "120px",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "rgba(217,70,239,0.20)",
          boxShadow: "0 0 120px rgba(255,0,255,.35)",
        }}
      />

      {/* Bottom Right Planet */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          right: "-180px",
          bottom: "80px",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217,70,239,0.15), rgba(168,85,247,0.05))",
          boxShadow: "0 0 180px rgba(255,0,255,.2)",
        }}
      />
    </div>
  );
}
