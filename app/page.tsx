'use client';

import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { QuienesSomos } from '@/components/quienes-somos';
import { Productos } from '@/components/productos';
import { Galeria } from '@/components/galeria';
import { Experiencia } from '@/components/experiencia';
import { Faq } from '@/components/faq';
import { Prensa } from '@/components/prensa';
import { Contacto } from '@/components/contacto';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Navbar />
      <Hero />
      <QuienesSomos />
      <Productos />
      <Galeria />
      <Experiencia />
      <Faq />
      <Prensa />
      <Contacto />
      <Footer />
    </ThemeProvider>
  );
}
