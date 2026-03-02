"use client";

import { Instagram, Facebook } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/data";

const socialIconMap: Record<string, React.ElementType> = {
  instagram: Instagram,
  facebook: Facebook,
};

export function Footer() {
  return (
    <footer className="border-t border-botanical/20 bg-navy-deep py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="mb-4 font-serif text-2xl text-cream">
              Destilería del Jardín
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-botanical-light">
              Destilería artesanal tucumana. Elaboramos bebidas espirituosas
              premium con botánicos locales, pasión y dedicación.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIconMap[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-botanical/20 text-botanical-light transition-all duration-300 hover:border-cream hover:text-cream"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-botanical-light">
              Navegación
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-botanical transition-colors duration-200 hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact summary */}
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-botanical-light">
              Contacto
            </h4>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 inline-block text-sm text-cream underline decoration-botanical/40 underline-offset-4 transition-colors hover:decoration-cream"
            >
              Escribinos por WhatsApp
            </a>
            <p className="text-xs leading-relaxed text-botanical">
              San Miguel de Tucumán, Argentina
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-botanical/10 pt-8 md:flex-row">
          <p className="text-xs text-botanical">
            &copy; {new Date().getFullYear()} Destilería del Jardín. Todos los derechos reservados.
          </p>
          <p className="rounded-full border border-botanical/20 px-4 py-1.5 text-xs text-botanical-light">
            +18 &mdash; Beber con responsabilidad
          </p>
        </div>
      </div>
    </footer>
  );
}
