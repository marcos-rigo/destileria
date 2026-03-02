"use client";

import { FAQS } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

export function Faq() {
  return (
    <SectionWrapper
      id="faq"
      className="relative overflow-hidden bg-navy-deep py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <SectionTitle
          subtitle="Preguntas frecuentes"
          title="FAQ"
          description="Respuestas a las consultas más habituales sobre nuestros productos, envíos, visitas y más."
        />

        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-botanical/20"
            >
              <AccordionTrigger className="text-cream hover:text-botanical-light hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-botanical-light leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  );
}
