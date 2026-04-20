import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: `${siteConfig.name} | Sistemas de Seguridad Premium`,
  description:
    "Instalación premium de cámaras de seguridad y sistemas de alarmas en La Habana. Servicio discreto, tecnología avanzada y confidencialidad total.",
  keywords: siteConfig.seoKeywords,
  openGraph: {
    title: `${siteConfig.name} | Sistemas de Seguridad Premium`,
    description:
      "Instalación discreta de cámaras y alarmas para hogares y negocios. Soporte directo y servicio confidencial en La Habana.",
    url: "https://example.com",
    siteName: siteConfig.name,
    type: "website",
  },
  alternates: {
    canonical: "https://example.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
