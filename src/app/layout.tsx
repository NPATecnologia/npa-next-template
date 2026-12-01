import type { Metadata } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-npa", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Projeto NPA",
  description: "Ponto de partida oficial dos projetos da NPA Tecnologia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
