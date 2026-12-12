import type { MetadataRoute } from "next"

const SITE_URL = "https://farevista.ipesfa-ushuaia.edu.ar"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/convocatoria", "/archivos", "/acerca-de"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }))
}
