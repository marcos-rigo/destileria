"use client";

import { motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-deep"
    >
      {/* Botanical pattern overlay */}
      <div className="botanical-pattern absolute inset-0 opacity-40" />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/50 via-transparent to-navy-deep/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/30 via-transparent to-navy-deep/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mx-auto mb-8 h-px w-24 bg-botanical-light"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-botanical-light"
        >
          Destilería Artesanal &mdash; Tucumán, Argentina
        </motion.p>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-5xl font-light leading-tight text-cream md:text-7xl lg:text-8xl"
        >
          <span className="block text-balance">Destilería</span>
          <span className="block italic text-balance">del Jardín</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-botanical-light md:text-xl"
        >
          Bebidas espirituosas premium elaboradas con botánicos locales,
          pasión artesanal y el espíritu del norte argentino.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#quienes-somos"
            className="rounded-full border border-cream/30 px-8 py-3.5 text-sm font-medium tracking-wide text-cream transition-all duration-300 hover:border-cream hover:bg-cream/10"
          >
            Conocer la destilería
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-sm font-medium tracking-wide text-navy-deep transition-all duration-300 hover:bg-botanical-light"
          >
            <MessageCircle className="h-4 w-4" />
            Hablar por WhatsApp
          </a>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mx-auto mt-12 h-px w-24 bg-botanical-light"
        />
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#quienes-somos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-label="Desplazar hacia abajo"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6 text-botanical-light" />
        </motion.div>
      </motion.a>
    </section>
  );
}
