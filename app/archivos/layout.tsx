import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Archivos",
  description: "Números anteriores de FA revista, con acceso a los artículos completos en PDF, organizados por volumen.",
  alternates: { canonical: "/archivos" },
  openGraph: { title: "Archivos | FA revista", description: "Números anteriores de FA revista, con acceso a los artículos completos en PDF, organizados por volumen.", url: "/archivos", images: [{ url: "/tapav4.png", width: 512, height: 800, alt: "Tapa del número actual de FA revista" }] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
