import type { Metadata } from "next";
import { Urbanist } from "next/font/google";

import "./globals.css";
import 'swiper/css'; //importamos swiperJs
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import Navbar from "@/components/navbar";
import Header from "@/components/header";
// Todo lo que esté en layout se compartirá en todas las páginas de la aplicación.

const urbanist = Urbanist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sergio Terrino | Backend Software Engineer",
  description: "Portfolio de Sergio Terrino, Backend Software Engineer especializado en Python, Google Cloud y ingeniería de datos.",
  metadataBase: new URL("https://stb-portfolio.netlify.app"),
  openGraph: {
    title: "Sergio Terrino | Backend Software Engineer",
    description: "Ingeniería backend y datos con Python y Google Cloud.",
    url: "https://stb-portfolio.netlify.app/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sergio Terrino | Backend Software Engineer",
    description: "Ingeniería backend y datos con Python y Google Cloud.",
  },
};

// En el layout se pone el header y el footer de la página. Ya que estos elementos se repiten en todas las páginas.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={urbanist.className}>
        <Header />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
