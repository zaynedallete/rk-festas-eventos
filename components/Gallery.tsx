"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  { src: "/imagens/espaco.jpeg", alt: "Espaço montado para evento", category: "Espaço" },
  { src: "/imagens/espaco03.jpeg", alt: "Área do espaço", category: "Espaço" },
  { src: "/imagens/espaco05.jpeg", alt: "Estrutura do espaço", category: "Espaço" },
  { src: "/imagens/espaco07.jpeg", alt: "Decoração", category: "Espaço" },
  { src: "/imagens/espaco09.jpeg", alt: "Ambiente interno", category: "Espaço" },
  { src: "/imagens/espaco11.jpeg", alt: "Área de convivência", category: "Espaço" },
  { src: "/imagens/piscina.jpeg", alt: "Piscina", category: "Piscina" },
  { src: "/imagens/piscina02.jpeg", alt: "Área da piscina", category: "Piscina" },
  { src: "/imagens/piscina03.jpeg", alt: "Piscina lateral", category: "Piscina" },
  { src: "/imagens/playground.jpeg", alt: "Playground e cama elástica", category: "Playground" },
  { src: "/imagens/fachada.jpeg", alt: "Fachada RK Festas e Eventos", category: "Espaço" },
];

const categories = ["Todos", "Espaço", "Piscina", "Playground"];

export default function Gallery() {
  const [active, setActive] = useState("Todos");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    active === "Todos" ? images : images.filter((img) => img.category === active);

  return (
    <section id="galeria" className="py-20 sm:py-28 bg-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            Nosso Espaço
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Conheça a <span className="text-[#C9A227]">RK Festas e Eventos</span>
          </h2>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                active === cat
                  ? "bg-[#C9A227] text-black"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((img) => (
            <div
              key={img.src}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
              onClick={() => setLightbox(img.src)}
            >
              <div className="relative w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-[#C9A227] transition-colors"
            onClick={() => setLightbox(null)}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative max-w-4xl w-full max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightbox}
              alt="Imagem ampliada"
              width={1200}
              height={900}
              className="object-contain w-full h-full max-h-[85vh] rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
