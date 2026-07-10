import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "R&S Buffet e Decorações",
  description: "Transformando celebrações em momentos inesquecíveis. Buffet, decoração e organização completa para casamentos, 15 anos e eventos corporativos.",
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WizardModal } from "@/components/wizard/WizardModal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col pt-[80px]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WizardModal />
      </body>
    </html>
  );
}
