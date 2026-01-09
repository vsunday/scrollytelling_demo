"use client";

import { TextReveal } from "@/components/TextReveal";
import { PinSection } from "@/components/PinSection";
import { StickyContent } from "@/components/StickyContent";
import { FadeInSection } from "@/components/FadeInSection";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import Link from "next/link";

export default function DemoPage() {
  return (
    <div className="scrollytelling-container">
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Navigation */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-md hover:bg-white transition-colors"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Hero Section */}
      <PinSection id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
        <TextReveal className="text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Generative AI
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            Scroll down to explore how transformers revolutionized artificial intelligence
          </p>
        </TextReveal>
      </PinSection>

      {/* Introduction */}
      <PinSection id="intro" className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <FadeInSection delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The Transformer Architecture
            </h2>
          </FadeInSection>
          <FadeInSection delay={0.3}>
            <p className="text-xl text-gray-700 leading-relaxed">
              Introduced in 2017, the Transformer architecture fundamentally changed
              how machines understand and generate language. Unlike previous approaches,
              transformers can process entire sequences of text simultaneously.
            </p>
          </FadeInSection>
        </div>
      </PinSection>

      {/* Attention Mechanism */}
      <PinSection id="attention" className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
        <StickyContent>
          <div className="text-center">
            <FadeInSection>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Self-Attention
              </h2>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <p className="text-xl text-gray-700 mb-6">
                  The key innovation: <span className="font-bold text-purple-600">attention mechanisms</span>
                </p>
                <p className="text-lg text-gray-600">
                  These allow the model to focus on different parts of the input
                  when processing each word, capturing context and relationships.
                </p>
              </div>
            </FadeInSection>
          </div>
        </StickyContent>
      </PinSection>

      {/* Training Process */}
      <PinSection id="training" className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <TextReveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              Training at Scale
            </h2>
          </TextReveal>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <FadeInSection delay={0.1}>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-900">
                  Massive Data
                </h3>
                <p className="text-gray-700">
                  Trained on billions of words from books, websites, and articles
                </p>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-3 text-purple-900">
                  Powerful Hardware
                </h3>
                <p className="text-gray-700">
                  Requires thousands of GPUs running for weeks or months
                </p>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.3}>
              <div className="bg-pink-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-3 text-pink-900">
                  Billions of Parameters
                </h3>
                <p className="text-gray-700">
                  Modern models contain hundreds of billions of learned values
                </p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </PinSection>

      {/* Applications */}
      <PinSection id="applications" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4">
          <FadeInSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              Real-World Impact
            </h2>
          </FadeInSection>
          <div className="space-y-6 mt-12">
            <TextReveal delay={0.1}>
              <div className="bg-white border-l-4 border-blue-500 p-6 shadow-md rounded-r-xl">
                <h3 className="text-2xl font-bold mb-2">Language Translation</h3>
                <p className="text-gray-600">Breaking down language barriers worldwide</p>
              </div>
            </TextReveal>
            <TextReveal delay={0.2}>
              <div className="bg-white border-l-4 border-purple-500 p-6 shadow-md rounded-r-xl">
                <h3 className="text-2xl font-bold mb-2">Content Generation</h3>
                <p className="text-gray-600">Assisting writers, developers, and creators</p>
              </div>
            </TextReveal>
            <TextReveal delay={0.3}>
              <div className="bg-white border-l-4 border-pink-500 p-6 shadow-md rounded-r-xl">
                <h3 className="text-2xl font-bold mb-2">Code Assistance</h3>
                <p className="text-gray-600">Accelerating software development</p>
              </div>
            </TextReveal>
          </div>
        </div>
      </PinSection>

      {/* Conclusion */}
      <PinSection id="conclusion" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-purple-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeInSection>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              The Future is Here
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Transformers have unlocked capabilities we once thought impossible,
              and we&apos;re only at the beginning of this revolution.
            </p>
            <Link
              href="/advanced"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Explore Advanced Example
            </Link>
          </FadeInSection>
        </div>
      </PinSection>
    </div>
  );
}
