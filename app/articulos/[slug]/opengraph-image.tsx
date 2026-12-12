import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { buscarArticulo, todosLosArticulos } from "@/lib/articulos"

export const alt = "Tarjeta de un artículo de FA revista: título, autores y tapa del número"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
  return todosLosArticulos().map(({ articulo }) => ({ slug: articulo.slug }))
}

type Params = { slug: string }

function tamanoTitulo(titulo: string) {
  if (titulo.length <= 20) return 84
  if (titulo.length <= 40) return 68
  if (titulo.length <= 80) return 54
  if (titulo.length <= 130) return 44
  return 35
}

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params
  const encontrado = buscarArticulo(slug)
  if (!encontrado) return new Response("No encontrado", { status: 404 })
  const { articulo, volumen } = encontrado
  const { franjas, tinta, fondo, acento } = volumen.colores

  const raiz = process.cwd()
  const [poppins, inter400, inter600, tapa] = await Promise.all([
    readFile(join(raiz, "assets/fonts/poppins-latin-700-normal.woff")),
    readFile(join(raiz, "assets/fonts/inter-latin-400-normal.woff")),
    readFile(join(raiz, "assets/fonts/inter-latin-600-normal.woff")),
    readFile(join(raiz, "public", volumen.tapa)),
  ])
  const tapaSrc = `data:image/png;base64,${tapa.toString("base64")}`
  const autores = articulo.authors.join(" · ")

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: fondo, fontFamily: "Inter" }}>
        {/* Franjas con los colores de la tapa */}
        <div style={{ display: "flex", flexDirection: "column", width: 18, height: "100%" }}>
          {franjas.map((c) => (
            <div key={c} style={{ flex: 1, background: c }} />
          ))}
        </div>

        {/* Texto */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "56px 48px 52px 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: acento,
              }}
            >
              {articulo.section}
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: "Poppins",
                fontSize: tamanoTitulo(articulo.title),
                lineHeight: 1.15,
                color: tinta,
                display: "block",
                lineClamp: 7,
              }}
            >
              {articulo.title}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 600, color: tinta }}>{autores}</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: 18,
                paddingTop: 18,
                borderTop: `2px solid ${tinta}22`,
                fontSize: 21,
                color: `${tinta}cc`,
              }}
            >
              <span style={{ fontFamily: "Poppins", color: tinta, fontSize: 24 }}>FA revista</span>
              <span style={{ margin: "0 14px" }}>·</span>
              <span>
                Vol. {volumen.numero} · {volumen.anio}
              </span>
            </div>
          </div>
        </div>

        {/* Tapa del número */}
        <div style={{ display: "flex", alignItems: "center", paddingRight: 56 }}>
          <img
            src={tapaSrc}
            width={300}
            height={469}
            style={{ boxShadow: "0 18px 40px rgba(56, 78, 88, 0.30)", borderRadius: 4 }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: poppins, weight: 700, style: "normal" },
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
        { name: "Inter", data: inter600, weight: 600, style: "normal" },
      ],
    },
  )
}
