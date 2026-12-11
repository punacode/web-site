import type { Metadata } from "next";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { ThemeProvider } from "@/contexts/themeContext";
import { alef, leagueSpartan } from "@/fonts/fonts";

export const metadata: Metadata = {
  title: "Puna Code - Salta",
  description: "Donde tus ideas toman altura",
  keywords: "sitios web, puna, punacode, puna code, marketing, asesoria, consultoria, agencia",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.punacode.ar"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${alef.variable} ${leagueSpartan.variable}`}>
      <head>
        <link rel="icon" href="/puna-code-logo.ico" type="image/x-icon" />
        <link rel="preload" as="image" href="/images/home-img-light.png" />
        <link rel="preload" as="image" href="/images/home-img-dark.png" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K3Q726FC"></script>
        <meta property="og:title" content="Puna Code - Salta" />
        <meta property="og:description" content="Donde tus ideas toman altura" />
        <meta property="og:type" content="website" />
      </head>
      <body className="antialiased">
          <ThemeProvider>
            <Header />
            {children}
            <Footer />
          </ThemeProvider>
      </body>
    </html>
  );
}
