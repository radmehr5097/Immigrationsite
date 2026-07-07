import React from "react";
import { motion } from "motion/react";

export default function AnimatedBackground({ isDark }: { isDark: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Glow Blob 1: Golden/Warm */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -80, 40, 0],
          scale: [1, 1.15, 0.9, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute top-[10%] right-[5%] w-[350px] h-[350px] rounded-full filter blur-[100px] opacity-40 transition-colors duration-1000 ${
          isDark ? "bg-[#C9A227]/20" : "bg-[#C9A227]/15"
        }`}
      />

      {/* Glow Blob 2: Cyan/Blue */}
      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 80, -50, 0],
          scale: [1, 0.85, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className={`absolute top-[35%] left-[5%] w-[450px] h-[450px] rounded-full filter blur-[120px] opacity-30 transition-colors duration-1000 ${
          isDark ? "bg-[#1E3A5F]/45" : "bg-[#1E3A5F]/20"
        }`}
      />

      {/* Glow Blob 3: Amber/Gold */}
      <motion.div
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -40, 60, 0],
          scale: [0.9, 1.1, 0.95, 0.9],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className={`absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full filter blur-[110px] opacity-25 transition-colors duration-1000 ${
          isDark ? "bg-[#C9A227]/15" : "bg-[#C9A227]/10"
        }`}
      />

      {/* Glow Blob 4: Light Teal/Navy */}
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 60, -80, 0],
          scale: [1.1, 0.9, 1.05, 1.1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8,
        }}
        className={`absolute bottom-[40%] left-[20%] w-[380px] h-[380px] rounded-full filter blur-[100px] opacity-35 transition-colors duration-1000 ${
          isDark ? "bg-[#0A1628]/50" : "bg-[#F5F5F0]/80"
        }`}
      />
    </div>
  );
}
