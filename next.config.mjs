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
    return [
      {
        // Corrección de apellido: Maggio → Maggi (dic. 2026)
        source: "/PDF/V4/5-%20articulo_deconstancio_maggio_bartolleli_hijos.pdf",
        destination: "/PDF/V4/5-%20articulo_deconstancio_maggi_bartolleli_hijos.pdf",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
