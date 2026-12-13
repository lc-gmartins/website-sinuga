import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

// =============================================================
// Fontes do Design System SINUGA
// Carregadas via next/font para zero-layout-shift e performance
// =============================================================

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// =============================================================
// Metadados SEO
// =============================================================

export const metadata: Metadata = {
  title: {
    default: "SINUGA — Simulação das Nações Unidas do Galdino",
    template: "%s | SINUGA",
  },
  description:
    "Plataforma institucional e repositório histórico oficial da SINUGA — Simulação das Nações Unidas do Colégio Estadual Dr. Galdino do Valle Filho.",
  keywords: ["SINUGA", "Nações Unidas", "Simulação", "Colégio Galdino", "MUN"],
  authors: [{ name: "SINUGA" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "SINUGA",
  },
};

// =============================================================
// Root Layout
// =============================================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-accent-500 selection:text-parchment-50">
        <Header />
        <Navigation />
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}

