/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
  // PDFs renombrados: el nombre viejo redirige al nuevo para no romper links ya compartidos.
  async redirects() {
    const hijosEnDeposito = "/PDF/V4/5-%20articulo_deconstancio_maggi_bartolelli_hijos.pdf"
    return [
      // "Hijos en depósito": correcciones de apellidos (dic. 2026).
      // Maggio → Maggi y Bartolleli → Bartolelli. Los nombres viejos llevan directo al PDF vigente.
      {
        source: "/PDF/V4/5-%20articulo_deconstancio_maggio_bartolleli_hijos.pdf",
        destination: hijosEnDeposito,
        permanent: true,
      },
      {
        source: "/PDF/V4/5-%20articulo_deconstancio_maggi_bartolleli_hijos.pdf",
        destination: hijosEnDeposito,
        permanent: true,
      },
    ]
  },
}

export default nextConfig
