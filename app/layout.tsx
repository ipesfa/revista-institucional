import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

const SITE_URL = "https://farevista.ipesfa-ushuaia.edu.ar"
const DESCRIPTION =
  "FA revista, revista académica del IPES \u201cFlorentino Ameghino\u201d (Ushuaia, Tierra del Fuego). Prácticas educativas y resistencia cultural. ISSN 3072-8835."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FA revista",
    template: "%s | FA revista",
  },
  description: DESCRIPTION,
  icons: {
    icon: "/fav4.png",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "FA revista",
    title: "FA revista",
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/tapav4.png", width: 512, height: 800, alt: "Tapa del número actual de FA revista" }],
  },
  twitter: {
    card: "summary",
    title: "FA revista",
    description: DESCRIPTION,
    images: ["/tapav4.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
