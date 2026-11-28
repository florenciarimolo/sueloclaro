import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

// Las páginas leen Supabase al generarse. Se regeneran cada hora para recoger los datos
// que las migraciones cambian después de la build de Vercel.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Robots aspiradores de gama media | SueloClaro",
    template: "%s | SueloClaro",
  },
  description:
    "Fichas de robots aspiradores Roborock, Dreame y Xiaomi entre 250 y 600 euros, y para quién encaja cada modelo.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "SueloClaro",
  },
  twitter: {
    card: "summary",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-ES" className={plexSans.variable}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <div className="mx-auto w-full max-w-screen-2xl flex-1 px-4 py-8 sm:px-6">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
