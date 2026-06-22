"use client";

import Particles from "@tsparticles/react";

export default function ParticleBackground() {
  return (
    <Particles
      style={{ position: "absolute", inset: 0, zIndex: 0 }}
      options={{
        fullScreen: {
          enable: false,
        },
        background: {
          color: {
            value: "transparent",
          },
        },
        particles: {
          number: {
            value: 60,
          },
          color: {
            value: "#00d9ff",
          },
          links: {
            enable: true,
            color: "#00d9ff",
            opacity: 0.06,
          },
          move: {
            enable: true,
            speed: 0.6,
          },
          opacity: {
            value: 0.3,
          },
          size: {
            value: 2,
          },
        },
      }}
    />
  );
}
