import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Destilería del Jardín | Bebidas Espirituosas Premium — Tucumán, Argentina",
  description:
    "Destilería artesanal tucumana. Gin y licores premium elaborados con botánicos locales y procesos artesanales de excelencia. Visitá nuestra destilería.",
  openGraph: {
    title: "Destilería del Jardín | Bebidas Espirituosas Premium",
    description:
      "Destilería artesanal tucumana. Gin y licores premium elaborados con botánicos locales.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${_inter.variable} ${_cormorant.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
