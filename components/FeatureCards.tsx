"use client";

import { Zap, Brain, Lock } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    icon: Zap,
    title: "Fast",
    description: "High speed responses with local and cloud AI.",
    border: "border-cyan-500/30",
    shadow: "shadow-[0_0_40px_rgba(0,255,255,.08)]",
    hoverShadow: "hover:shadow-[0_0_60px_rgba(0,255,255,.18)]",
    glow: "from-cyan-500/10",
    iconBg: "bg-cyan-500/10 border-cyan-500/30",
    iconGlow: "shadow-[0_0_30px_rgba(0,255,255,.3)]",
    iconColor: "text-cyan-400",
    titleColor: "text-cyan-400",
  },
  {
    icon: Brain,
    title: "Smart",
    description: "Multiple AI models and advanced reasoning.",
    border: "border-fuchsia-500/30",
    shadow: "shadow-[0_0_40px_rgba(255,0,255,.08)]",
    hoverShadow: "hover:shadow-[0_0_60px_rgba(255,0,255,.18)]",
    glow: "from-fuchsia-500/10",
    iconBg: "bg-fuchsia-500/10 border-fuchsia-500/30",
    iconGlow: "shadow-[0_0_30px_rgba(255,0,255,.3)]",
    iconColor: "text-fuchsia-400",
    titleColor: "text-fuchsia-400",
  },
  {
    icon: Lock,
    title: "Private",
    description: "Your conversations stay yours.",
    border: "border-blue-500/30",
    shadow: "shadow-[0_0_40px_rgba(0,100,255,.08)]",
    hoverShadow: "hover:shadow-[0_0_60px_rgba(0,100,255,.18)]",
    glow: "from-blue-500/10",
    iconBg: "bg-blue-500/10 border-blue-500/30",
    iconGlow: "shadow-[0_0_30px_rgba(0,100,255,.3)]",
    iconColor: "text-blue-400",
    titleColor: "text-blue-400",
  },
];

export default function FeatureCards() {
  return (
    <section className="relative z-20 mt-16 pb-32 px-6">
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`
              rounded-3xl p-8
              bg-white/[0.04]
              backdrop-blur-xl
              border ${card.border}
              ${card.shadow}
              ${card.hoverShadow}
              overflow-hidden relative
              transition-all duration-300
              flex flex-col items-center text-center
            `}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.glow} to-transparent`} />

            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-16 h-16 rounded-full border ${card.iconBg} flex items-center justify-center ${card.iconGlow} mb-5`}>
                <card.icon size={28} className={card.iconColor} />
              </div>

              <h3 className={`text-2xl font-bold ${card.titleColor} mb-3`}>
                {card.title}
              </h3>

              <p className="text-gray-400 text-sm leading-6">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
