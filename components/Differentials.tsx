"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const differentials = [
  { icon: "🏠", title: "Tudo em um só lugar", description: "Espaço, decoração, churrasqueiro e garçons. Um fornecedor, zero dor de cabeça." },
  { icon: "😊", title: "Mais praticidade", description: "Você aproveita a festa enquanto nossa equipe cuida de tudo, do começo ao fim." },
  { icon: "✅", title: "Estrutura completa", description: "Piscina, churrasqueira, área aberta, espaço climatizado e cozinha equipada." },
  { icon: "👨‍🍳", title: "Equipe profissional", description: "Churrasqueiro especialista e garçons treinados para o melhor atendimento." },
  { icon: "❤️", title: "Atendimento personalizado", description: "Cada evento é único. Planejamos tudo conforme a sua necessidade." },
  { icon: "💰", title: "Custo-benefício", description: "Preço justo com qualidade garantida. Orçamento personalizado sem compromisso." },
];

const collageImages = [
  { src: "/imagens/piscina02.jpeg", alt: "Piscina" },
  { src: "/imagens/churrasco09.jpeg", alt: "Churrasco" },
  { src: "/imagens/espaco13.jpeg", alt: "Espaço" },
  { src: "/imagens/playground02.jpeg", alt: "Playground" },
];

export default function Differentials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 sm:py-32 bg-[#111111] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C9A227]/4 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-xs font-semibold uppercase tracking-[0.3em] px-3 py-1.5 rounded-full mb-4">
              Diferenciais
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
              Por que escolher a{" "}
              <span className="text-gradient-gold">RK Festas e Eventos?</span>
            </h2>
            <p className="text-white/50 text-base sm:text-lg mb-10">
              Seu evento organizado do começo ao fim.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {differentials.map((diff, i) => (
                <motion.div
                  key={diff.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="group flex gap-4 bg-[#1A1A1A] rounded-xl p-4 border border-white/5 hover:border-[#C9A227]/30 transition-all"
                >
                  <span className="text-2xl mt-0.5 flex-shrink-0">{diff.icon}</span>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1 group-hover:text-[#C9A227] transition-colors">{diff.title}</h4>
                    <p className="text-white/40 text-xs leading-relaxed">{diff.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Collage de imagens */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-3"
          >
            {collageImages.map((img, i) => (
              <div
                key={img.src}
                className={`relative rounded-2xl overflow-hidden ${i % 2 === 1 ? "mt-6" : ""}`}
                style={{ height: "200px" }}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
