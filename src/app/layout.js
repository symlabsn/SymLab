// Formules : la feuille de style de KaTeX vient du paquet npm, pas d'un CDN, pour
// s'afficher aussi hors connexion.
import "katex/dist/katex.min.css";
import "./polices/polices.css";
import "./globals.css";
import "./theme.css";
import "./site.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import BandeauHorsLigne from "@/components/etats/BandeauHorsLigne";
import { Analytics } from '@vercel/analytics/react';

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
  // Interface claire, en-tête bleu foncé (maquette de décembre 2026) : la barre du
  // navigateur prend la couleur de l'en-tête (--nav-1 de theme.css).
  themeColor: "#0A2257",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning data-theme="light">
      <body
        className="antialiased min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <Navbar />
        <BandeauHorsLigne />
        <main className="main-content flex-1">{children}</main>
        <MobileBottomNav />
        <Analytics />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
