'use client'

import { useEffect, useState } from 'react'

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }> }

export function AdminPwaInstall() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true)
    const onBeforeInstall = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    const onInstalled = () => { setInstalled(true); setInstallPrompt(null); setMessage('Aplicativo instalado com sucesso!') }
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/admin/sw.js', { scope: '/admin/' }).catch(() => setMessage('Não foi possível preparar a instalação. Atualize a página e tente novamente.'))
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = async () => {
    if (!installPrompt) {
      setMessage('No Chrome, abra o menu ⋮ e escolha “Instalar app” ou “Adicionar à tela inicial”.')
      return
    }
    await installPrompt.prompt()
    const choice = await installPrompt.userChoice
    if (choice.outcome === 'accepted') setMessage('Instalação confirmada. Aguarde o aplicativo ser adicionado.')
    setInstallPrompt(null)
  }

  if (installed) return <p className="admin-install-note">Painel instalado no dispositivo</p>
  return <div className="admin-install-wrap"><button type="button" className="admin-install-button" onClick={install}>Instalar aplicativo do painel</button>{message && <p className="admin-install-note" role="status">{message}</p>}</div>
}
