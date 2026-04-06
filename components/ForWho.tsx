"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const events = [
  { icon: "🥂", label: "Festas e Confraternizações" },
  { icon: "🎂", label: "Aniversários" },
  { icon: "🎈", label: "Eventos Temáticos" },
  { icon: "💍", label: "Casamentos" },
  { icon: "👩‍🎓", label: "Formaturas" },
  { icon: "💐", label: "Eventos Especiais" },
  { icon: "🍽️", label: "Recepções" },
  { icon: "🎉", label: "Comemorações" },
];

export default function ForWho() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#C9A227]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#C9A227]/5 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-xs font-semibold uppercase tracking-[0.3em] px-3 py-1.5 rounded-full mb-4">
            Para Quem É
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Atendemos{" "}
            <span className="text-gradient-gold">todos os tipos</span>{" "}
            de celebração
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Seja qual for o seu evento, temos a estrutura ideal para torná-lo inesquecível.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {events.map((ev, i) => (
            <motion.div
              key={ev.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative bg-[#171717] border border-white/5 rounded-2xl p-6 text-center hover:border-[#C9A227]/50 hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-default"
            >
              {/* Glow no hover */}
              <div className="absolute inset-0 bg-[#C9A227]/0 group-hover:bg-[#C9A227]/5 transition-colors duration-300 rounded-2xl" />

              <motion.span
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: i * 0.3 }}
                className="text-4xl sm:text-5xl block mb-3 relative z-10"
              >
                {ev.icon}
              </motion.span>
              <p className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors relative z-10">
                {ev.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
