import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CompartirArticulo } from "@/components/compartir-articulo"
import { REVISTA, SITE_URL, buscarArticulo, todosLosArticulos } from "@/lib/articulos"

export const dynamicParams = false

export function generateStaticParams() {
  return todosLosArticulos().map(({ articulo }) => ({ slug: articulo.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const encontrado = buscarArticulo(slug)
  if (!encontrado) return {}
  const { articulo, volumen } = encontrado
  const autores = articulo.authors.join(", ")
  const descripcion = `${articulo.section} · ${autores}. FA revista, Vol. ${volumen.numero} (${volumen.anio}).`
  return {
    title: articulo.title,
    description: descripcion,
    authors: articulo.authors.map((name) => ({ name })),
    alternates: { canonical: `/articulos/${slug}` },
    openGraph: {
      type: "article",
      title: `${articulo.title} | FA revista`,
      description: descripcion,
      url: `/articulos/${slug}`,
      authors: articulo.authors,
    },
    twitter: { card: "summary_large_image" },
    // Etiquetas que lee Google Académico (Google Scholar) para indexar el artículo.
    other: {
      citation_title: articulo.title,
      citation_author: articulo.authors,
      citation_publication_date: String(volumen.anio),
      citation_journal_title: REVISTA.nombre,
      citation_issn: REVISTA.issn,
      citation_volume: String(volumen.numero),
      citation_publisher: REVISTA.editorial,
      citation_language: "es",
      citation_abstract_html_url: `${SITE_URL}/articulos/${slug}`,
      ...(articulo.pdfUrl ? { citation_pdf_url: SITE_URL + encodeURI(articulo.pdfUrl) } : {}),
    },
  }
}

export default async function ArticuloPage({ params }: Props) {
  const { slug } = await params
  const encontrado = buscarArticulo(slug)
  if (!encontrado) notFound()
  const { articulo, volumen } = encontrado
  const url = `${SITE_URL}/articulos/${slug}`
  const [c1, c2, c3] = volumen.colores.franjas

  return (
    <div className="bg-white">
      <div
        className="h-2 w-full"
        style={{ background: `linear-gradient(90deg, ${c1} 0 33.33%, ${c2} 33.33% 66.66%, ${c3} 66.66% 100%)` }}
      />
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="max-w-5xl mx-auto">
          <Link href="/#articulos-seccion" className="inline-flex items-center text-sm font-medium text-blue-800 hover:underline">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver al índice del número
          </Link>

          <div className="mt-8 flex flex-col-reverse md:flex-row gap-10 md:gap-14 md:items-start">
            <div className="flex-1">
              <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: volumen.colores.acento }}>
                {articulo.section}
              </p>
              <h1 className="mt-3 text-3xl md:text-4xl font-bold leading-tight text-gray-900">{articulo.title}</h1>
              <p className="mt-5 text-lg text-gray-700">{articulo.authors.join(", ")}</p>
              <p className="mt-2 text-sm text-gray-500">
                FA revista · Vol. {volumen.numero} · {volumen.anio}
              </p>
              <p className="mt-1 text-sm italic text-gray-500">{volumen.titulo}</p>

              {articulo.pdfUrl && (
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button asChild variant="outline" className="border-blue-800 text-blue-800 hover:bg-blue-50">
                    <a href={articulo.pdfUrl} target="_blank" rel="noopener noreferrer">
                      <FileText aria-hidden="true" />
                      Ver PDF
                    </a>
                  </Button>
                  <Button asChild className="bg-blue-800 hover:bg-blue-900 text-white">
                    <a href={articulo.pdfUrl} download>
                      <Download aria-hidden="true" />
                      Descargar PDF
                    </a>
                  </Button>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-200">
                <CompartirArticulo url={url} titulo={articulo.title} />
              </div>
            </div>

            <div className="flex-shrink-0 self-center md:self-start">
              <Image
                src={volumen.tapa}
                alt={`Tapa de FA revista, Vol. ${volumen.numero}`}
                width={220}
                height={344}
                className="w-[160px] h-auto md:w-[220px] shadow-lg rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
