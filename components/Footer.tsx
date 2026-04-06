export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold tracking-wider mb-3">
              RK <span className="text-[#C9A227]">FESTAS E EVENTOS</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Locação e fornecimento de artigos para festas em Teresina – PI.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[#C9A227] text-xs font-semibold uppercase tracking-widest mb-3">
              Navegação
            </p>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                ["Início", "#inicio"],
                ["Sobre Nós", "#sobre"],
                ["Serviços", "#servicos"],
                ["Galeria", "#galeria"],
                ["Contato", "#contato"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="hover:text-[#C9A227] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[#C9A227] text-xs font-semibold uppercase tracking-widest mb-3">
              Contato
            </p>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="flex gap-2">
                <span>📍</span>
                <span>Av. José Soares, Quadra 12, Lote 24/25 — Bairro Angelim, Teresina – PI</span>
              </li>
              <li>
                <a
                  href="https://wa.me/5586994177120"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2 hover:text-[#C9A227] transition-colors"
                >
                  <span>📞</span>
                  <span>(86) 9 9417-7120</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/rkeventos_teresinaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2 hover:text-[#C9A227] transition-colors"
                >
                  <span>📸</span>
                  <span>@rkeventos_teresinaa</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <p className="text-center text-white/30 text-xs">
          © {new Date().getFullYear()} RK Festas e Eventos. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
