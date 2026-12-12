import type { MetadataRoute } from "next"
import { SITE_URL, todosLosArticulos } from "@/lib/articulos"

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = ["", "/convocatoria", "/archivos", "/acerca-de"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }))
  const articulos = todosLosArticulos().map(({ articulo }) => ({
    url: `${SITE_URL}/articulos/${articulo.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }))
  return [...paginas, ...articulos]
}
