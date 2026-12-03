import type { Metadata, Viewport } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import './globals.css'
import { MediaProtection } from '@/components/media-protection'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins' })
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-playfair' })

export const metadata: Metadata = { title: 'Nos Braços de Jesus', description: 'Transforme uma foto especial em uma emocionante homenagem.', manifest: '/admin/manifest.webmanifest' }
export const viewport: Viewport = { themeColor: '#faf7f0' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={`bg-background ${poppins.variable} ${playfair.variable}`}><body className="font-sans antialiased"><MediaProtection />{children}</body></html>
}
