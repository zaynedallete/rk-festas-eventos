import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RK Festas e Eventos — Festas e Eventos em Teresina, PI",
  description:
    "Espaço completo para festas em Teresina. Piscina, churrasqueiro profissional, equipe de garçons e locação de artigos para festa. Solicite seu orçamento!",
  keywords: "eventos teresina, espaço para festas teresina, churrasqueiro profissional, locação artigos festa, RK Festas e Eventos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className={`${inter.className} min-h-full bg-[#0A0A0A] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
