import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/admin/',
    name: 'Painel Administrativo — Nos Braços de Jesus',
    short_name: 'Painel Admin',
    description: 'Acesse e gerencie os pedidos de homenagens.',
    start_url: '/admin/',
    scope: '/admin/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#faf7f0',
    theme_color: '#faf7f0',
    prefer_related_applications: false,
    icons: [
      { src: '/admin-icon.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
      { src: '/admin-icon.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' },
      { src: '/admin-icon.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'maskable' }
    ]
  }
}
