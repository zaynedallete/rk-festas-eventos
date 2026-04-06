"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const itens = [
  "Salgados e frios variados",
  "Doces e sobremesas",
  "Mesa de frios completa",
  "Pratos quentes",
  "Montagem e apresentação",
  "Atendimento durante o evento",
];

export default function Buffet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Decoração */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A227]/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-xs font-semibold uppercase tracking-[0.3em] px-3 py-1.5 rounded-full mb-4">
              Serviço de Buffet
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight">
              Buffet completo para{" "}
              <span className="text-gradient-gold">encantar</span>{" "}
              seus convidados
            </h2>

            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-4">
              Oferecemos serviço de buffet completo para festas e eventos, com uma seleção
              cuidadosa de pratos que combinam sabor, apresentação e qualidade.
            </p>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-8">
              Da mesa de frios à sobremesa, cuidamos de cada detalhe para que a alimentação
              do seu evento seja <strong className="text-white">impecável e inesquecível</strong>.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-10">
              {itens.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="text-[#C9A227] text-lg leading-none flex-shrink-0">✦</span>
                  <span className="text-white/70 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            <a
              href="https://wa.me/5586994177120?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20serviço%20de%20buffet."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 shimmer-btn text-black font-black px-7 py-3.5 rounded-xl shadow-lg glow-gold-sm hover:-translate-y-0.5 transition-transform"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Solicitar Buffet
            </a>
          </motion.div>

          {/* Imagem */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-80 sm:h-[480px] rounded-2xl overflow-hidden glow-gold">
              <Image
                src="/imagens/buffet.jpg"
                alt="Buffet RK Festas e Eventos"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Badge flutuante */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute bottom-6 right-6 bg-black/80 backdrop-blur-md border border-[#C9A227]/40 rounded-xl px-4 py-3 text-right"
              >
                <p className="text-[#C9A227] font-bold text-sm">🍽️ Buffet Premium</p>
                <p className="text-white/60 text-xs mt-0.5">Sabor e elegância no seu evento</p>
              </motion.div>
            </div>

            {/* Borda decorativa */}
            <div className="absolute -bottom-3 -left-3 w-full h-full border-2 border-[#C9A227]/20 rounded-2xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
