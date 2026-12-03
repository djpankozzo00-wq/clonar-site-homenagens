import Link from 'next/link'

export function SiteHeader({ home = false }: { home?: boolean }) {
  return <header className={`site-header ${home ? 'home-header' : ''}`}><Link href="/" aria-label="Nos Braços de Jesus — início">{home && <img src="/assets/logo.png" alt="" />}<span>Nos Braços de Jesus</span></Link></header>
}
