// Datos de los números que tienen página propia por artículo (desde el Vol. 4).
// Al publicar un número nuevo: agregarlo al principio de `volumenes`.
// No borrar los anteriores: sus links ya fueron compartidos por los autores.

export interface Article {
  id: string
  /** Parte final de la URL: /articulos/<slug>. No cambiarla una vez publicada. */
  slug: string
  title: string
  authors: string[]
  section: string
  pdfUrl?: string
  dossierEditor?: string
}

export interface Section {
  name: string
  articles: Article[]
  subsections?: Section[]
}

export interface Volumen {
  numero: number
  anio: number
  etiqueta: string
  titulo: string
  tapa: string
  /** Colores tomados de la tapa, usados en la tarjeta para compartir. */
  colores: { franjas: [string, string, string]; tinta: string; fondo: string; acento: string }
  secciones: Section[]
}

const V4 = "/PDF/V4/"

export const volumen4: Volumen = {
  numero: 4,
  anio: 2026,
  etiqueta: "2026  |  Año 2  |  Vol. 4",
  titulo:
    "Arraigo, paisajes, éxodos: trayectorias de las literaturas recientes del continente americano de la Columbia Británica hasta Tierra del Fuego",
  tapa: "/tapav4.png",
  colores: {
    franjas: ["#688aa5", "#d26f57", "#5a7253"],
    tinta: "#384e58",
    fondo: "#f8f1e7",
    acento: "#d26f57",
  },
  secciones: [
    {
      name: "Prácticas y experiencias educativas",
      articles: [
        {
          id: "practicas-v4-1",
          slug: "cuando-las-pantallas-se-apagan",
          title: "Cuando las pantallas se apagan… Ser humanos o ser silicio",
          authors: ["Mario Alejandro Hernández"],
          section: "Prácticas y experiencias educativas",
          pdfUrl: V4 + "1- articulo_hernandez_ser_humanos.pdf",
        },
      ],
    },
    {
      name: "Artículos científicos",
      articles: [
        {
          id: "cientificos-v4-1",
          slug: "entre-la-emancipacion-pedagogica-y-la-acreditacion-estatal",
          title:
            "Entre la emancipación pedagógica y la acreditación estatal: Tensiones y prácticas de evaluación en un Bachillerato Popular de Tierra del Fuego, Antártida e Islas del Atlántico Sur, Argentina",
          authors: ["Gustavo Gabriel Gómez Ciavatelli", "Liliana Mónica Ángel"],
          section: "Artículos científicos",
          pdfUrl: V4 + "2- articulo_gomez_angel.pdf",
        },
      ],
    },
    {
      name: "Reseñas bibliográficas",
      articles: [
        {
          id: "resenas-v4-1",
          slug: "resena-desde-el-sur-de-las-ciencias",
          title: "Reseña: Desde el sur de las ciencias. Cultura, arte y política",
          authors: ["Vanina Carla Perazzo", "Shion-en Cenatiempo"],
          section: "Reseñas bibliográficas",
          pdfUrl: V4 + "3- articulo_perazzo_cenatiempo_resena.pdf",
        },
      ],
    },
    {
      name: "Entrevistas",
      articles: [
        {
          id: "entrevistas-v4-1",
          slug: "la-direccion-escolar-como-construccion-pedagogica-y-politica",
          title:
            "La dirección escolar como construcción pedagógica y política: los desafíos de hacer que las cosas sucedan. Entrevista a Graciela Krichesky",
          authors: ["Gustavo Gabriel Gómez Ciavatelli"],
          section: "Entrevistas",
          pdfUrl: V4 + "4- articulo_gomez_entrevista_krichesky.pdf",
        },
      ],
    },
    {
      name: "Dilemas y coyunturas",
      articles: [
        {
          id: "dilemas-v4-1",
          slug: "hijos-en-deposito",
          title: "Hijos en depósito. Discapacidad y vulnerabilidad",
          authors: ["Eliana de Constancio", "Jorgelina Maggio", "Micaela Bartolleli"],
          section: "Dilemas y coyunturas",
          pdfUrl: V4 + "5- articulo_deconstancio_maggio_bartolleli_hijos.pdf",
        },
      ],
    },
    {
      name: "Literaturas Breves",
      articles: [
        {
          id: "literaturas-v4-1",
          slug: "correteando-andamios",
          title: "Correteando andamios",
          authors: ["Mario Alejandro Hernández"],
          section: "Literaturas Breves",
          pdfUrl: V4 + "6- articulo_hernandez_correteando_andamios.pdf",
        },
        {
          id: "literaturas-v4-2",
          slug: "barro",
          title: "Barro",
          authors: ["Juan Nebeneinander"],
          section: "Literaturas Breves",
          pdfUrl: V4 + "7- articulo_alfonsi_barro.pdf",
        },
      ],
    },
  ],
}

/** Número que se muestra en la home. */
export const volumenActual = volumen4

/** Números con página por artículo, del más nuevo al más viejo. */
export const volumenes: Volumen[] = [volumen4]

export interface ArticuloConVolumen {
  articulo: Article
  volumen: Volumen
}

export function todosLosArticulos(): ArticuloConVolumen[] {
  return volumenes.flatMap((volumen) =>
    volumen.secciones.flatMap((s) => [...s.articles, ...(s.subsections ?? []).flatMap((ss) => ss.articles)]).map(
      (articulo) => ({ articulo, volumen }),
    ),
  )
}

export function buscarArticulo(slug: string): ArticuloConVolumen | undefined {
  return todosLosArticulos().find((a) => a.articulo.slug === slug)
}

export const SITE_URL = "https://farevista.ipesfa-ushuaia.edu.ar"

export const REVISTA = {
  nombre: "FA revista",
  issn: "3072-8835",
  editorial: "IPES \u201cFlorentino Ameghino\u201d",
}
