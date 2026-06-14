"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function HeroBlob() {
  const { scrollY } = useScroll();
  // Map scroll position to a clockwise rotation. 3000px of scroll = one full turn.
  // Start offset by 90° clockwise from the resting positions.
  const rotateRaw = useTransform(scrollY, [0, 3000], [90, 450]);
  // Smooth it out so it eases rather than tracking scroll 1:1.
  const rotate = useSpring(rotateRaw, { stiffness: 80, damping: 20, mass: 0.4 });

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Main torus/ring */}
      <div
        className="relative w-72 h-72 md:w-96 md:h-96 rounded-full"
        style={{
          background: "radial-gradient(ellipse at 35% 40%, #6366f1 0%, #1A5CFF 40%, #0d3a99 70%, transparent 100%)",
          boxShadow: "0 0 80px 20px rgba(26,92,255,0.15), inset 0 0 60px 20px rgba(0,0,0,0.3)",
        }}
      >
        {/* Inner cutout for torus effect */}
        <div
          className="absolute inset-10 rounded-full"
          style={{
            background: "radial-gradient(ellipse at center, #EEEEF0 40%, rgba(238,238,240,0.6) 70%, transparent 100%)",
          }}
        />
        {/* Highlight */}
        <div
          className="absolute top-8 left-10 w-20 h-8 rounded-full opacity-40"
          style={{ background: "radial-gradient(ellipse, white, transparent)" }}
        />
      </div>

      {/* Orbit layer — sized to the blue circle, rotates clockwise as you scroll */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ rotate }}
      >
        {/* Floating sphere — coral */}
        <div
          className="absolute -top-6 -right-4 w-16 h-16 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 30%, #ff9472, #e85d75)",
            boxShadow: "0 8px 32px rgba(232,93,117,0.4)",
          }}
        />

        {/* Floating sphere — purple */}
        <div
          className="absolute bottom-2 -left-8 w-12 h-12 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 30%, #a78bfa, #7c3aed)",
            boxShadow: "0 8px 32px rgba(124,58,237,0.4)",
          }}
        />
      </motion.div>

      {/* Small accent dot */}
      <div
        className="absolute top-1/2 -right-10 w-6 h-6 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #34d399, #059669)",
          boxShadow: "0 4px 16px rgba(5,150,105,0.4)",
        }}
      />
    </div>
  );
}
