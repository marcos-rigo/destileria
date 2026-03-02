"use client";

import { MessageCircle, Mail, MapPin } from "lucide-react";
import { WHATSAPP_URL, EMAIL, ADDRESS, GOOGLE_MAPS_EMBED } from "@/lib/data";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

export function Contacto() {
  return (
    <SectionWrapper
      id="contacto"
      className="relative overflow-hidden bg-navy py-24 md:py-32"
    >
      <div className="botanical-pattern absolute inset-0 opacity-15" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle
          subtitle="Escribinos"
          title="Contacto"
          description="Estamos para ayudarte. Consultanos por WhatsApp, correo o acercate a conocernos."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            {/* WhatsApp Card */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-xl border border-botanical/20 bg-navy-deep/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-botanical-light/40 hover:bg-navy-deep/70"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cream transition-colors duration-300 group-hover:bg-botanical-light">
                <MessageCircle className="h-6 w-6 text-navy-deep" />
              </div>
              <div>
                <h3 className="mb-1 font-serif text-lg text-cream">WhatsApp</h3>
                <p className="text-sm text-botanical-light">
                  Escribinos directamente y te respondemos a la brevedad.
                </p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-5 rounded-xl border border-botanical/20 bg-navy-deep/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-botanical-light/40 hover:bg-navy-deep/70"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-light/50 transition-colors duration-300 group-hover:bg-navy-light">
                <Mail className="h-6 w-6 text-botanical-light" />
              </div>
              <div>
                <h3 className="mb-1 font-serif text-lg text-cream">Email</h3>
                <p className="text-sm text-botanical-light">{EMAIL}</p>
              </div>
            </a>

            {/* Address Card */}
            <div className="group flex items-center gap-5 rounded-xl border border-botanical/20 bg-navy-deep/50 p-6 backdrop-blur-sm">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-light/50">
                <MapPin className="h-6 w-6 text-botanical-light" />
              </div>
              <div>
                <h3 className="mb-1 font-serif text-lg text-cream">Ubicación</h3>
                <p className="text-sm text-botanical-light">{ADDRESS}</p>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="overflow-hidden rounded-xl border border-botanical/20">
            <iframe
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Destilería del Jardín"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
