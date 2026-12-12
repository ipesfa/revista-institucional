"use client"

import { useState } from "react"
import { Check, Link2, Share2 } from "lucide-react"
import { IconoWhatsApp } from "@/components/icono-whatsapp"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface Props {
  url: string
  titulo: string
}

/** Botón chico con menú (WhatsApp / Copiar link) para el índice de la home. */
export function BotonCompartir({ url, titulo }: Props) {
  const [copiado, setCopiado] = useState(false)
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

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-800 hover:bg-blue-50 hover:text-blue-900 flex-shrink-0 self-center"
          aria-label={copiado ? "Link copiado" : `Compartir: ${titulo}`}
          title={copiado ? "¡Link copiado!" : "Compartir"}
        >
          {copiado ? <Check aria-hidden="true" /> : <Share2 aria-hidden="true" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem asChild>
          <a href={`https://wa.me/?text=${textoWhatsApp}`} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
            <IconoWhatsApp className="text-[#25D366]" aria-hidden="true" />
            WhatsApp
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={copiar} className="cursor-pointer">
          <Link2 aria-hidden="true" />
          Copiar link
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
