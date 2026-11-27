import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import { Splash } from "@/components/site/Splash";
import { SITE_URL, STUDIO } from "@/lib/site-content";
import { SPLASH_SCRIPT } from "@/lib/splash";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// A light, elegant serif for headings; Figtree stays as the quiet body face.
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const TITLE = `${STUDIO.name} - Yoga, Pilates e relaxamento no ${STUDIO.locality}`;
const DESCRIPTION = `Estúdio de Yoga, Pilates e relaxamento no ${STUDIO.locality}. Turmas pequenas, ao teu ritmo.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [`yoga ${STUDIO.locality}`, `pilates ${STUDIO.locality}`, "yoga kids", "meditação", "estúdio de yoga"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: STUDIO.name,
    locale: "pt_PT",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F5EF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
        <Splash />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
