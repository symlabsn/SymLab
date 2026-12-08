import { Inter, Roboto_Slab, Lato } from "next/font/google";
// Formules : la feuille de style de KaTeX vient du paquet npm, pas d'un CDN, pour
// s'afficher aussi hors connexion.
import "katex/dist/katex.min.css";
import "./globals.css";
import "./theme.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import AnalyticsWrapper from "@/components/AnalyticsWrapper";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const robotoSlab = Roboto_Slab({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700", "800"], 
  variable: "--font-roboto-slab",
  display: "swap"
});
const lato = Lato({ 
  subsets: ["latin"], 
  weight: ["300", "400", "700", "900"], 
  variable: "--font-lato",
  display: "swap"
});

export const metadata = {
  title: "SymLab - Laboratoire STEM & Sciences Sénégal (Collège & Lycée)",
  description: "Plateforme scientifique interactive du Sénégal : Collège (6e, 5e, 4e, 3e - BFEM) et Lycée (2nde, 1ère, Terminale - BAC). Cours complets, simulations 3D et TP virtuels, programmation Python.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SymLab",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  // Pas de maximumScale ni de userScalable: false : les élèves doivent pouvoir zoomer
  // (WCAG 1.4.4). Les scènes 3D gardent leurs gestes (touch-action: none sur le canvas).
  viewportFit: "cover",
  // Thème sombre pour tout le site (décembre 2026) : la barre du navigateur
  // prend la couleur du fond (--bg de theme.css).
  themeColor: "#08151A",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning data-theme="dark">
      <body
        className={`${inter.variable} ${robotoSlab.variable} ${lato.variable} antialiased min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <AnalyticsWrapper>
          <Navbar />
          <main className="main-content flex-1">{children}</main>
          <MobileBottomNav />
        </AnalyticsWrapper>
        <Analytics />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
