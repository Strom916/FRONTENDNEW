"use client";

import { motion } from "framer-motion";

const stars = [...Array(40)].map((_, i) => ({
  id: i,
  left: `${(i * 137.5) % 100}%`,
  top: `${(i * 97.3) % 100}%`,
  duration: 2 + (i % 5),
}));

export default function Stars() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      {stars.map((star) => (
        <motion.div
          key={star.id}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: star.duration, repeat: Infinity }}
          style={{
            position: "absolute",
            width: "2px",
            height: "2px",
            background: "white",
            borderRadius: "50%",
            left: star.left,
            top: star.top,
          }}
        />
      ))}
    </div>
  );
}
