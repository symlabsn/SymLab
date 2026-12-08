import { Inter, Roboto_Slab, Lato } from "next/font/google";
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
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0E7C86",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning data-theme="light">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" integrity="sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV" crossOrigin="anonymous" />
        <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js" integrity="sha384-XjKyOOlGwcjNTAIQHIpgOno0Hl1YQqzUOEleOLALmuqehneUG+vnGctmUb0ZY0l8" crossOrigin="anonymous"></script>
        <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js" integrity="sha384-+VBxd3r6XgURycqtZ117nYw44OOcIax56Z4dCRWbxyPt0Koah1uHoK0o4+/RRE05" crossOrigin="anonymous"></script>
      </head>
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
