"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { PRODUCTS, WHATSAPP_URL } from "@/lib/data";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

export function Productos() {
  return (
    <SectionWrapper
      id="productos"
      className="relative overflow-hidden bg-navy-deep py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle
          subtitle="Nuestra línea"
          title="Qué ofrecemos"
          description="Cada producto es el resultado de meses de investigación, selección de botánicos y destilación artesanal. Descubrí nuestra línea de bebidas espirituosas."
        />

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-botanical/20 bg-navy/50 backdrop-blur-sm transition-all duration-300 hover:border-botanical-light/40"
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-navy-light/30">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" />
              </div>

              {/* Product Info */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 font-serif text-lg text-cream">{product.name}</h3>
                <p className="mb-4 text-sm leading-relaxed text-botanical-light">
                  {product.description}
                </p>

                {/* Notes */}
                <div className="mb-4">
                  <p className="mb-1 text-xs uppercase tracking-wider text-botanical">
                    Notas
                  </p>
                  <p className="text-xs text-botanical-light">{product.notes}</p>
                </div>

                {/* Serving suggestion */}
                <div className="mb-6">
                  <p className="mb-1 text-xs uppercase tracking-wider text-botanical">
                    Sugerencia
                  </p>
                  <p className="text-xs text-botanical-light">{product.serving}</p>
                </div>

                {/* CTA */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 rounded-full border border-cream/20 py-2.5 text-xs font-medium text-cream transition-all duration-300 hover:border-cream hover:bg-cream/10"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Consultar stock
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
