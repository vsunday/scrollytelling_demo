"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export default function AdvancedPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress for the entire container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Transform scroll progress into animation values
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [1, 2, 0.8, 0.5]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 0, 0]);
  const visualOpacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [1, 0.5, 0.3]);

  return (
    <div ref={containerRef} className="scrollytelling-container bg-black text-white relative">
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Navigation */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors text-white"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Sticky visualization that animates as you scroll */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="relative w-full max-w-4xl mx-auto px-4"
          style={{ opacity: visualOpacity }}
        >
          {/* Animated circle */}
          <motion.div
            style={{ scale, rotate }}
            className="w-32 h-32 md:w-64 md:h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto shadow-2xl"
          />

          {/* Animated text overlay */}
          <motion.div
            style={{ opacity: textOpacity }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-center">
              Advanced Scrollytelling
            </h1>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll content sections */}
      <div className="relative z-10">
        <div className="h-screen" />

        <div className="min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Complex Animations
            </h2>
            <p className="text-xl text-gray-300">
              This example demonstrates scroll-driven animations with Framer Motion.
              The circle scales, rotates, and fades based on your scroll position.
            </p>
          </motion.div>
        </div>

        <div className="min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Precise Control
            </h2>
            <p className="text-xl text-gray-300">
              Framer Motion and useScroll provide frame-perfect control over
              your scroll-based animations with hardware acceleration.
            </p>
          </motion.div>
        </div>

        <div className="min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Infinite Possibilities
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Combine with data visualizations, canvas animations, WebGL,
              and more to create truly immersive experiences.
            </p>
            <Link
              href="/demo"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Back to Simple Demo
            </Link>
          </motion.div>
        </div>

        {/* Extra space for scroll */}
        <div className="h-screen" />
      </div>
    </div>
  );
}
