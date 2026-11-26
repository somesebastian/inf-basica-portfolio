import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const WEBSITE_URL = "https://novus-two-tan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: {
    default: "Portafolio Académico",
    template: "%s | Portafolio Académico", // Equivalent to your `makeTitle` helper
  },
  description: "Portafolio Académico - Informática Básica",
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    url: WEBSITE_URL,
    type: "website",
    title: "Portafolio Académico",
    description: "Portafolio Académico - Informática Básica",
    images: [
      {
        url: "/og-image.png", // Add your OG image path here (e.g., "/og-image.png")
        alt: "novus-two-tan.vercel.app (captura de pantalla)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@sebastianvondoom", // Removed the '/' from '@/sebastianvondoom' for valid Twitter handle format
    site: WEBSITE_URL,
  },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
