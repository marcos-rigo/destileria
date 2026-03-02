"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionWrapper({ children, className = "", id }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id={id} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionTitle({
  subtitle,
  title,
  description,
}: {
  subtitle?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-16 max-w-2xl text-center">
      {subtitle && (
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-botanical-light">
          {subtitle}
        </p>
      )}
      <h2 className="font-serif text-3xl font-light text-cream md:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-botanical-light">{description}</p>
      )}
      <div className="mx-auto mt-6 h-px w-16 bg-botanical-light/40" />
    </div>
  );
}

export function Divider() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="h-px w-12 bg-botanical-light/20" />
      <div className="mx-3 h-1.5 w-1.5 rotate-45 border border-botanical-light/30" />
      <div className="h-px w-12 bg-botanical-light/20" />
    </div>
  );
}
