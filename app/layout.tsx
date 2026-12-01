import type { Metadata } from "next";
import { Bodoni_Moda, Great_Vibes, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Solenidade Militar de Formatura · Beatriz",
  description:
    "Convite para a solenidade militar de formatura de Beatriz — 10/12/2026. Solenidade às 19h, jantar às 21h.",
  openGraph: {
    title: "Solenidade Militar de Formatura · Beatriz",
    description: "10 de dezembro de 2026 · Solenidade 19h · Jantar 21h",
    images: ["/fotos/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${script.variable} ${sans.variable}`}>
        {children}
      </body>
    </html>
  );
}
