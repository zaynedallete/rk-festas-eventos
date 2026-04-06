"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const checkItems = [
  "Espaço completo para festas",
  "Itens de decoração e utilidades",
  "Churrasqueiro profissional",
  "Equipe de garçons treinados",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="py-24 sm:py-32 bg-[#111111] relative overflow-hidden">
      {/* Decoração de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C9A227]/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Imagem com moldura dourada */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-80 sm:h-[480px] rounded-2xl overflow-hidden glow-gold">
              <Image
                src="/imagens/fachada02.jpeg"
                alt="Fachada RK Festas e Eventos"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              {/* Badge flutuante */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md border border-[#C9A227]/40 rounded-xl px-4 py-3"
              >
                <p className="text-[#C9A227] font-bold text-sm">⭐ Estrutura Premium</p>
                <p className="text-white/60 text-xs mt-0.5">Bairro Angelim, Teresina – PI</p>
              </motion.div>
            </div>

            {/* Borda decorativa */}
            <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-[#C9A227]/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="inline-block bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-xs font-semibold uppercase tracking-[0.3em] px-3 py-1.5 rounded-full mb-4">
              Quem Somos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight">
              Nascemos para{" "}
              <span className="text-gradient-gold">facilitar</span>{" "}
              a realização de eventos
            </h2>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-4">
              A RK Festas e Eventos nasceu com o propósito de facilitar a realização de eventos,
              oferecendo uma solução completa para quem busca praticidade sem abrir mão da qualidade.
            </p>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-8">
              Nosso compromisso é simples: entregar um evento <strong className="text-white">bem organizado, bonito
              e com atendimento profissional</strong>, para que você aproveite cada momento sem preocupação.
            </p>

            <div className="space-y-3 mb-10">
              {checkItems.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/40 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-[#C9A227]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/80 text-sm sm:text-base">{item}</span>
                </motion.div>
              ))}
            </div>

            <a
              href="https://wa.me/5586994177120?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20RK%20Festas%20e%20Eventos."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 shimmer-btn text-black font-black px-7 py-3.5 rounded-xl shadow-lg glow-gold-sm hover:-translate-y-0.5 transition-transform"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Fale Conosco
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
