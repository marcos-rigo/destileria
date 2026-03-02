"use client";

import { FlaskConical, Leaf, Award, Eye, Settings } from "lucide-react";
import { VALUES } from "@/lib/data";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

const iconMap = {
  flask: FlaskConical,
  leaf: Leaf,
  award: Award,
};

export function QuienesSomos() {
  return (
    <SectionWrapper
      id="quienes-somos"
      className="relative overflow-hidden bg-navy py-24 md:py-32"
    >
      <div className="botanical-pattern absolute inset-0 opacity-20" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle
          subtitle="Nuestra historia"
          title="Quiénes somos"
          description="Somos una destilería artesanal nacida en el corazón de Tucumán, donde la tradición se encuentra con la innovación y los botánicos locales se transforman en bebidas de autor."
        />

        {/* Narrative block */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <p className="leading-relaxed text-botanical-light">
            En Destilería del Jardín creemos que cada botella cuenta una historia.
            Desde nuestros primeros ensayos hasta hoy, hemos buscado capturar la
            esencia del norte argentino en cada destilado: los cítricos de nuestros
            valles, las hierbas de nuestras sierras, y la dedicación de quienes
            eligen hacer las cosas bien, sin apuros ni atajos.
          </p>
        </div>

        {/* Value cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((value) => {
            const Icon = iconMap[value.icon];
            return (
              <div
                key={value.title}
                className="group rounded-xl border border-botanical/20 bg-navy-deep/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-botanical-light/40 hover:bg-navy-deep/70"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-navy-light/50">
                  <Icon className="h-5 w-5 text-botanical-light" />
                </div>
                <h3 className="mb-3 font-serif text-xl text-cream">{value.title}</h3>
                <p className="text-sm leading-relaxed text-botanical-light">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Vision & Process */}
        <div className="mt-20 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-botanical/20 bg-navy-deep/40 p-8 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-light/50">
                <Eye className="h-5 w-5 text-botanical-light" />
              </div>
              <h3 className="font-serif text-xl text-cream">Nuestra visión</h3>
            </div>
            <p className="text-sm leading-relaxed text-botanical-light">
              Ser referentes en destilación artesanal del norte argentino,
              llevando los sabores tucumanos al país y al mundo con productos que
              reflejen identidad, calidad y compromiso con lo local.
            </p>
          </div>
          <div className="rounded-xl border border-botanical/20 bg-navy-deep/40 p-8 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-light/50">
                <Settings className="h-5 w-5 text-botanical-light" />
              </div>
              <h3 className="font-serif text-xl text-cream">Nuestro proceso</h3>
            </div>
            <p className="text-sm leading-relaxed text-botanical-light">
              Destilamos en pequeños lotes usando un alambique de cobre,
              maceramos botánicos seleccionados a mano y embotellamos con
              controles de calidad rigurosos. Cada paso es artesanal.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
