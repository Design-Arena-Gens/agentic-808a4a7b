import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const metadata: Metadata = {
  title: "PostuLink Brand Studio",
  description:
    "Présentation du logo PostuLink, identité visuelle et ressources téléchargeables."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${ibmPlexSans.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
