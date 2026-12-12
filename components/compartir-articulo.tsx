"use client"

import { useEffect, useState } from "react"
import { Check, Link2, Share2 } from "lucide-react"
import { IconoWhatsApp } from "@/components/icono-whatsapp"
import { Button } from "@/components/ui/button"

interface Props {
  url: string
  titulo: string
}

export function CompartirArticulo({ url, titulo }: Props) {
  const [copiado, setCopiado] = useState(false)
  const [puedeCompartir, setPuedeCompartir] = useState(false)

  useEffect(() => {
    setPuedeCompartir(typeof navigator !== "undefined" && typeof navigator.share === "function")
  }, [])

  const textoWhatsApp = encodeURIComponent(`${titulo} | FA revista\n${url}`)

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // El navegador no permitió copiar: no hacemos nada.
    }
  }

  const compartir = async () => {
    try {
      await navigator.share({ title: `${titulo} | FA revista`, url })
    } catch {
      // La persona canceló el menú de compartir.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-gray-600 mr-1">Compartir:</span>
      <Button asChild variant="outline" className="border-blue-800 text-blue-800 hover:bg-blue-50">
        <a href={`https://wa.me/?text=${textoWhatsApp}`} target="_blank" rel="noopener noreferrer">
          <IconoWhatsApp className="text-[#25D366]" aria-hidden="true" />
          WhatsApp
        </a>
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={copiar}
        className="border-blue-800 text-blue-800 hover:bg-blue-50"
      >
        {copiado ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
        {copiado ? "¡Copiado!" : "Copiar link"}
      </Button>
      {puedeCompartir && (
        <Button
          type="button"
            variant="outline"
          onClick={compartir}
          className="border-blue-800 text-blue-800 hover:bg-blue-50"
        >
          <Share2 aria-hidden="true" />
          Más opciones
        </Button>
      )}
    </div>
  )
}
