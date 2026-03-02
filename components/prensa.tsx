"use client";

import Image from "next/image";
import { PRESS_MENTIONS, PRESS_QUOTE } from "@/lib/data";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

export function Prensa() {
  return (
    <SectionWrapper
      id="prensa"
      className="relative overflow-hidden bg-navy py-24 md:py-32"
    >
      <div className="botanical-pattern absolute inset-0 opacity-15" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle
          subtitle="Nos mencionan"
          title="Prensa & Reconocimientos"
        />

        {/* Press logos */}
        <div className="mb-16 flex flex-wrap items-center justify-center gap-8">
          {PRESS_MENTIONS.map((mention) => (
            <div
              key={mention.name}
              className="flex h-16 items-center rounded-lg border border-botanical/10 bg-navy-deep/30 px-6 transition-colors duration-300 hover:border-botanical-light/30"
            >
              <Image
                src={mention.logo}
                alt={mention.name}
                width={120}
                height={40}
                className="opacity-50 transition-opacity duration-300 hover:opacity-80"
              />
            </div>
          ))}
        </div>

        {/* Quote block */}
        <div className="mx-auto max-w-3xl rounded-xl border border-botanical/20 bg-navy-deep/40 p-10 text-center backdrop-blur-sm md:p-14">
          <div className="mb-6 font-serif text-4xl text-botanical-light/30">
            {'\u201C'}
          </div>
          <blockquote className="font-serif text-xl leading-relaxed text-cream italic md:text-2xl text-pretty">
            {PRESS_QUOTE.text}
          </blockquote>
          <p className="mt-6 text-sm tracking-wide text-botanical-light">
            {PRESS_QUOTE.author}
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
