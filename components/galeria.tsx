"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/data";
import { SectionWrapper, SectionTitle } from "@/components/section-wrapper";

export function Galeria() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <SectionWrapper
      id="galeria"
      className="relative overflow-hidden bg-navy-deep py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionTitle
          subtitle="Nuestra destilería"
          title="Galería"
          description="Imágenes de nuestro espacio, nuestro proceso y nuestras creaciones."
        />

        {/* Masonry Grid */}
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {GALLERY_IMAGES.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group mb-4 block w-full overflow-hidden rounded-lg"
              aria-label={`Ver imagen: ${image.alt}`}
            >
              <div
                className={`relative overflow-hidden ${
                  image.tall ? "aspect-[2/3]" : "aspect-square"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy-deep/0 transition-colors duration-300 group-hover:bg-navy-deep/30" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-xs text-cream">{image.alt}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/95 p-6 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 text-cream transition-colors hover:text-botanical-light"
                aria-label="Cerrar imagen"
              >
                <X className="h-8 w-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-h-[80vh] max-w-4xl overflow-hidden rounded-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={GALLERY_IMAGES[selectedImage].src}
                  alt={GALLERY_IMAGES[selectedImage].alt}
                  width={800}
                  height={600}
                  className="h-auto max-h-[80vh] w-auto rounded-xl object-contain"
                />
                <p className="mt-4 text-center text-sm text-botanical-light">
                  {GALLERY_IMAGES[selectedImage].alt}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
