import Link from 'next/link'
import { Heart, Image as ImageIcon, Sparkles } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'

export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main className="home-main">
        <img className="hero-image" src="/assets/hero.png" alt="Homenagem de reencontro e abraço com Jesus" />
        <a className="download-button media-download" href="/assets/hero.png" download="imagem-homenagem.png">Baixar imagem de exemplo</a>
        <p className="hero-description">Transforme a foto de quem deixou saudade em um <strong>vídeo emocionante</strong> de homenagem.</p>
        <Link className="hero-cta" href="/homenagem"><span>COMEÇAR MINHA HOMENAGEM <Heart size={15} /></span><small>Clique aqui para começar</small></Link>
        <div className="rating">4.9 · 15.657 famílias já se emocionaram</div>
        <p className="home-subtitle">Homenagens Feitas com Carinho e Respeito</p>
        <section className="how-card" aria-labelledby="how-title">
          <h2 id="how-title">Como funciona?</h2>
          <div className="how-row"><span><Heart size={22} /></span><b>1. Você conta para quem é a homenagem.</b></div>
          <div className="how-row"><span><ImageIcon size={22} /></span><b>2. Envie uma foto especial.</b></div>
          <div className="how-row"><span><Sparkles size={22} /></span><b>3. Escolha qual Homenagem prefere.</b></div>
        </section>
      </main>
    </>
  )
}
