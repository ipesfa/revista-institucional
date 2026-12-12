import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Acerca de",
  description: "Sobre FA revista: enfoque, equipo editorial, políticas de secciones, directrices para autores y contacto.",
  alternates: { canonical: "/acerca-de" },
  openGraph: { title: "Acerca de | FA revista", description: "Sobre FA revista: enfoque, equipo editorial, políticas de secciones, directrices para autores y contacto.", url: "/acerca-de", images: [{ url: "/tapav4.png", width: 512, height: 800, alt: "Tapa del número actual de FA revista" }] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
