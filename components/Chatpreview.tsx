"use client";

import { motion } from "framer-motion";

export default function ChatPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="
      relative
      z-10
      mt-32
      mx-auto
      w-[900px]
      rounded-[40px]
      border border-cyan-500/20
      bg-white/[0.03]
      backdrop-blur-xl
      p-10
      shadow-[0_0_80px_rgba(0,255,255,.08)]
      "
    >
      <div className="space-y-8">

        <div className="flex justify-end">
          <div className="bg-cyan-500 px-6 py-4 rounded-3xl text-black max-w-[300px]">
            How do I create a website?
          </div>
        </div>

        <div className="flex">
          <div className="bg-white/10 px-6 py-4 rounded-3xl max-w-[500px]">
            I can help you build a modern website with Next.js,
            Tailwind CSS and a futuristic UI.
          </div>
        </div>

      </div>
    </motion.div>
  );
}
