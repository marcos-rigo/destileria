"use client";

import { Wine, Users, Gift, MessageCircle } from "lucide-react";
import { EXPERIENCES, WHATSAPP_URL } from "@/lib/data";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

const iconMap = {
  wine: Wine,
  users: Users,
  gift: Gift,
};

export function Experiencia() {
  return (
    <SectionWrapper
      id="experiencia"
      className="relative overflow-hidden bg-navy py-24 md:py-32"
    >
      <div className="botanical-pattern absolute inset-0 opacity-15" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle
          subtitle="Viví la destilería"
          title="Experiencia"
          description="Te invitamos a conocernos de cerca: recorrer nuestro espacio, descubrir el proceso de elaboración y disfrutar nuestras creaciones en un entorno único."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {EXPERIENCES.map((exp) => {
            const Icon = iconMap[exp.icon];
            return (
              <div
                key={exp.title}
                className="group flex flex-col rounded-xl border border-botanical/20 bg-navy-deep/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-botanical-light/40 hover:bg-navy-deep/70"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-navy-light/50 transition-colors duration-300 group-hover:bg-navy-light">
                  <Icon className="h-6 w-6 text-botanical-light" />
                </div>
                <h3 className="mb-3 font-serif text-xl text-cream">{exp.title}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-botanical-light">
                  {exp.description}
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-medium text-cream transition-colors duration-300 hover:text-botanical-light"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Consultar disponibilidad
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
