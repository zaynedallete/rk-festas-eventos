"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    id: "espaco",
    title: "Espaço para Eventos",
    description: "Ambiente completo para celebrar. Piscina, churrasqueira, área aberta e espaço climatizado em um só lugar.",
    image: "/imagens/espaco01.jpeg",
    items: ["Piscina", "Churrasqueira", "Área aberta ampla", "Cozinha equipada", "Espaço climatizado"],
    badge: "Mais Procurado",
    icon: "🏡",
  },
  {
    id: "locacao",
    title: "Locação de Artigos",
    description: "Tudo para montar sua festa com praticidade. Mesas, cadeiras, louças e decoração completa.",
    image: "/imagens/espaco08.jpeg",
    items: ["Mesas e cadeiras", "Pratos, talheres e taças", "Itens decorativos", "Estrutura completa"],
    badge: null,
    icon: "🎊",
  },
  {
    id: "churrasco",
    title: "Churrasqueiro Profissional",
    description: "O churrasqueiro Ricardo é especialista em gastronomia de alto nível. Uma experiência que eleva o nível da sua festa.",
    image: "/imagens/churrasco.jpeg",
    items: ["Fogo de chão", "Leitão escalado", "Leitão pururucado", "Churrasco profissional"],
    badge: null,
    icon: "🔥",
  },
  {
    id: "garcons",
    title: "Equipe de Garçons",
    description: "Atendimento que faz a diferença. Equipe treinada para cuidar de cada detalhe durante o seu evento.",
    image: "/imagens/espaco04.jpeg",
    items: ["Agilidade no serviço", "Organização durante o evento", "Atendimento cordial", "Postura profissional"],
    badge: null,
    icon: "🍽️",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="servicos" className="py-24 sm:py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Glow de fundo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] bg-[#C9A227]/4 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-xs font-semibold uppercase tracking-[0.3em] px-3 py-1.5 rounded-full mb-4">
            O Que Oferecemos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 leading-tight">
            Tudo para o seu evento{" "}
            <span className="text-gradient-gold">em um só lugar</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            Na RK Festas e Eventos, você resolve tudo com uma única empresa. Sem dor de cabeça.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group bg-[#171717] rounded-2xl overflow-hidden border border-white/5 hover:border-[#C9A227]/40 transition-all duration-400 hover:-translate-y-2 hover:glow-gold"
            >
              {/* Imagem */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/20 to-transparent" />

                {/* Ícone */}
                <div className="absolute top-4 left-4 w-10 h-10 bg-black/60 backdrop-blur-md rounded-xl flex items-center justify-center text-xl border border-white/10">
                  {service.icon}
                </div>

                {service.badge && (
                  <span className="absolute top-4 right-4 shimmer-btn text-black text-xs font-black px-3 py-1 rounded-full">
                    {service.badge}
                  </span>
                )}
              </div>

              {/* Conteúdo */}
              <div className="p-6">
                <h3 className="text-xl font-black mb-2 group-hover:text-[#C9A227] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{service.description}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-white/60">
                      <span className="text-[#C9A227] text-base leading-none">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
