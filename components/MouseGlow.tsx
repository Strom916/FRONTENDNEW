"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      style={{
        pointerEvents: "none",
        position: "fixed",
        zIndex: 1,
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        filter: "blur(120px)",
        background: "rgba(6,182,212,0.10)",
        left: position.x - 200,
        top: position.y - 200,
        transition: "left 0.3s, top 0.3s",
      }}
    />
  );
}
