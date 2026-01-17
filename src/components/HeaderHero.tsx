"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export const HeaderHero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <header
      ref={ref}
      className="relative w-full h-[100vh] flex items-center justify-center overflow-hidden"
    >
      <motion.div 
        style={{ y: yBg }}
        className="absolute top-0 left-0 w-full h-full z-0"
      >
    <video
      className="w-full h-full object-cover"
      src="/videos/header.webm"
      autoPlay
      loop
      muted
      playsInline
    />
        {/* Gradient overlay integrated with parallax layer */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/40" />
      </motion.div>

      {/* Additional static overlay for text readability if needed */}
       <div className="absolute top-0 left-0 w-full h-full z-10 bg-black/20" />

      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-20 flex flex-col items-center justify-center w-full h-full text-center px-4"
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl md:text-5xl text-white/90 max-w-4xl mb-2 font-serif tracking-wide"
        >
          Elevate your legacy.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-3xl text-white/70 max-w-3xl mb-10 font-serif font-light"
        >
          Experience the new era of distinction.
        </motion.p>

        {/* Call to action button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
      <Link
        href="#explore"
        className="group relative inline-flex items-center justify-center px-10 py-4 overflow-hidden rounded-full bg-white/10 backdrop-blur-sm text-white border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
      >
        <span className="relative font-semibold tracking-wider uppercase text-sm">Explore Now</span>
      </Link>
        </motion.div>

      {/* Animated scroll indicator */}
      <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.5, duration: 1 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
        <span className="text-white/50 text-[10px] tracking-[0.3em] mt-2 uppercase">Scroll</span>
      </motion.div>
    </motion.div>
  </header>
  );
};
export default HeaderHero;
