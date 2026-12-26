import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "JB Studio Capilar | Alcabideche e Sintra",
  description:
    "Cabelo, barba e soluções capilares em Alcabideche e Sintra. Escolha o espaço JB Studio Capilar e marque online através da Fresha.",
  applicationName: "JB Studio Capilar",
  keywords: [
    "JB Studio Capilar",
    "barbearia Alcabideche",
    "barbearia Sintra",
    "corte degradê",
    "micropigmentação capilar",
    "prótese capilar",
    "Johnny Academy"
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "JB Studio Capilar",
    title: "JB Studio Capilar | Dois espaços. Um padrão de excelência.",
    description:
      "Cabelo, barba e soluções capilares com técnica e atenção ao detalhe. Alcabideche e Sintra."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large"
    }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#001309"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-PT">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Instrument+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
