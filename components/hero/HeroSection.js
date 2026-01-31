"use client";
import { motion } from "framer-motion";
import Hero3D from "./Hero3D";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D BACKGROUND */}
      <div className="absolute inset-0 opacity-40">
        <Hero3D />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-extrabold leading-tight"
        >
          We Edit Videos<br />
          That <span className="text-purple-400">Convert</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-lg text-zinc-300"
        >
          Reels • Shorts • Promotions • Creators
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-10 flex justify-center gap-6"
        >
          <a href="/contact" className="px-8 py-4 bg-white text-black rounded-xl font-semibold">
            Get Started
          </a>
          <a href="/services" className="px-8 py-4 border border-white/30 rounded-xl">
            View Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
