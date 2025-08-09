import type { Metadata } from "next";
import "./globals.css";
import { Montserrat, Playfair_Display } from "next/font/google";

const montserrat = Montserrat({ subsets:["latin"], variable:"--font-mont", weight:["300","400","500","600"] });
const playfair = Playfair_Display({ subsets:["latin"], variable:"--font-playfair", weight:["700"] });

export const metadata: Metadata = {
  title: "Lalla – Cuoca e Sommelier a domicilio",
  description: "Cene a domicilio, eventi, cooking class e abbinamenti vino con Lalla.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className={`${montserrat.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
