'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowRight, Heart, ImagePlus } from 'lucide-react'
import { buildPixPayload } from '@/lib/pix'

const relationships = [
  { label: 'Minha mãe', name: 'sua mãe' },
  { label: 'Meu pai', name: 'seu pai' },
  { label: 'Meu companheiro ou companheira', name: 'seu amor' },
  { label: 'Meu filho ou filha', name: 'seu filho ou filha' },
  { label: 'Meu avô ou minha avó', name: 'seu avô ou sua avó' },
  { label: 'Outro familiar ou amigo', name: 'essa pessoa especial' },
]
const plans = [
  { name: 'Homenagem Simples', description: 'Uma despedida linda e emocionante, com o ente querido sendo recebido por Jesus em uma cena de luz, paz e fé.', oldPrice: 'R$ 75,00', price: 'R$ 34,90', amountCents: 3490, video: '/assets/simple.mp4' },
  { name: 'Homenagem Especial', description: 'Uma linda e emocionante despedida, mostrando o ente querido sendo recebido por Jesus em uma cena de luz, paz e acolhimento. Uma forma delicada de eternizar a fé e o amor.', oldPrice: 'R$ 97,90', price: 'R$ 54,90', amountCents: 5490, video: '/assets/special.mp4' },
]

export function TributeFlow() {
  const [step, setStep] = useState(0)
  const [person, setPerson] = useState(relationships[0])
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoUrl, setPhotoUrl] = useState('')
  const [error, setError] = useState('')
  const [plan, setPlan] = useState(plans[0])
  const [whatsapp, setWhatsapp] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const changeStep = (next: number) => { setStep(next); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const selectPhoto = (file?: File) => {
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('Escolha uma imagem JPG, PNG ou WebP.'); return }
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    setPhoto(file); setPhotoUrl(URL.createObjectURL(file)); setError('')
  }
  const submitOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!photo || submitting) return
    setSubmitting(true); setError('')
    try {
      const data = new FormData()
      data.set('whatsapp', whatsapp); data.set('relationship', person.label); data.set('plan', plan.name); data.set('photo', photo)
      const response = await fetch('/api/orders', { method: 'POST', body: data })
      const result = await response.json()
      if (!response.ok) { setError(result.error || 'Não foi possível salvar seu pedido.'); return }
      setSaved(true)
    } catch { setError('Não foi possível enviar seu pedido. Tente novamente.') } finally { setSubmitting(false) }
  }
  const pixCode = buildPixPayload(plan.amountCents)
  const copyPix = async () => {
    try { await navigator.clipboard.writeText(pixCode); setCopied(true) } catch { setError('Não foi possível copiar. Selecione o código abaixo e copie manualmente.') }
  }
  return <main className="flow-main">
    {step === 0 && <>
      <div className="eyebrow">PASSO 1 DE 3</div>
      <h1>Quem seria a pessoa Homenageada?</h1>
      <div className="choices" role="group" aria-label="Quem seria a pessoa homenageada?">
        {relationships.map(item => <button className="choice" key={item.label} onClick={() => { setPerson(item); changeStep(1) }}><span className="choice-icon"><Heart size={19} /></span><span>{item.label}</span><ArrowRight className="choice-arrow" size={17} /></button>)}
      </div>
    </>}
    {step === 1 && <>
      <div className="eyebrow">FOTO ESPECIAL</div>
      <h1>A foto que eterniza {person.name}.</h1>
      <p className="flow-intro">Escolha a foto preferida de {person.name}, com o rostinho bem visível.</p>
      <div className="upload-card">
        {photoUrl ? <img className="photo-preview" src={photoUrl} alt="Foto selecionada para a homenagem" /> : <ImagePlus className="upload-icon" size={36} />}
        <p>A foto pode ser de corpo inteiro, da cintura para cima ou junto com outra pessoa; o importante é que o rosto esteja visível.</p>
        <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" aria-label="Escolher foto da galeria" className="sr-only" onChange={event => selectPhoto(event.target.files?.[0])} />
        <button className="upload-button" onClick={() => fileInput.current?.click()}><strong>{photo ? 'Trocar foto da galeria' : 'Enviar foto da galeria'}</strong><small>{photo ? photo.name : 'Toque para selecionar uma imagem'}</small></button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="flow-buttons"><button className="back-button" onClick={() => changeStep(0)}>Voltar</button><button className="next-button" onClick={() => photo ? changeStep(2) : setError('Escolha uma foto para continuar.')}>Continuar</button></div>
    </>}
    {step === 2 && <>
      <div className="eyebrow">ESCOLHA SUA HOMENAGEM</div>
      <h1 className="plans-heading">Escolha como deseja eternizar essa lembrança especial.</h1>
      <div className="plans">{plans.map((item, index) => <article className="plan-card" key={item.name}>
        <video className="plan-video" controls playsInline preload="metadata" aria-label={`Demonstração da ${item.name}`} src={item.video} />
        <a className="download-button" href={item.video} download={`${index === 0 ? 'homenagem-simples' : 'homenagem-especial'}.mp4`}>Baixar vídeo de exemplo</a>
        <h2>{item.name}</h2><p>{item.description}</p>
        {index === 1 && <p className="gift"><strong>Brinde especial:</strong> Na compra da sua homenagem, você recebe uma foto digital exclusiva!</p>}
        <div className="old-price">De {item.oldPrice}</div><div className="price">Por {item.price}</div>
        <button className="next-button plan-button" onClick={() => { setPlan(item); setCopied(false); changeStep(3) }}>Quero Minha Homenagem</button>
      </article>)}</div>
      <div className="story"><p>Imagina a paz de saber que a pessoa que você tanto amou agora está sendo recebida com amor e carinho?</p><p>É exatamente esse sentimento que essa homenagem transmite.</p><p>Uma imagem que conforta, que traz fé e que você vai querer guardar para sempre.</p></div>
      <img className="how-image" src="/assets/how-it-works.png" alt="Como funciona: homenagem simples em 4 passos" />
      <a className="download-button media-download" href="/assets/how-it-works.png" download="como-funciona-homenagem.png">Baixar imagem explicativa</a>
      <section className="reviews"><h2>Depoimentos</h2><p>Deslize para o lado para ver as mensagens de quem já recebeu sua homenagem.</p><div className="review-list">{[1,2,3,4].map(n => <div className="review-item" key={n}><img src={`/assets/review-${n}.jpeg`} alt={`Depoimento de cliente ${n}`} /><a className="download-button" href={`/assets/review-${n}.jpeg`} download={`depoimento-cliente-${n}.jpeg`}>Baixar imagem</a></div>)}</div></section>
      <button className="back-button full" onClick={() => changeStep(1)}>Voltar</button>
    </>}
    {step === 3 && <>
      <div className="eyebrow">PAGAMENTO VIA PIX</div>
      <h1 className="plans-heading">Sua homenagem especial</h1>
      <div className="payment-card"><h2>{plan.name}</h2><p>Valor da homenagem</p><div className="price">{plan.price}</div>
        {!saved ? <form onSubmit={submitOrder}><p>Informe seu WhatsApp para entrarmos em contato e enviar sua homenagem.</p><label htmlFor="whatsapp">WhatsApp com DDD</label><input id="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" required value={whatsapp} onChange={event => setWhatsapp(event.target.value)} /><p className="pix-note">Sua foto e seu contato serão enviados junto com o pedido.</p>{error && <p className="error" role="alert">{error}</p>}<button className="next-button" disabled={submitting}>{submitting ? 'Enviando pedido...' : 'Continuar para o Pix'}</button></form> : <><div className="notice" role="status"><strong>Pedido enviado!</strong><p>Agora copie o código e pague pelo aplicativo do seu banco. O pagamento será conferido manualmente.</p></div><label htmlFor="pix-code">Pix copia e cola</label><textarea id="pix-code" readOnly value={pixCode} rows={4} /><button className="next-button" onClick={copyPix}>{copied ? 'Código copiado!' : 'Copiar código Pix'}</button>{error && <p className="error" role="alert">{error}</p>}<p className="pix-note">O código já contém o valor de {plan.price}. Confira o valor e o destinatário no aplicativo do banco antes de pagar.</p></>}
      </div>
      {!saved && <button className="back-button full" onClick={() => changeStep(2)}>Voltar às homenagens</button>}
    </>}
    <footer className="flow-footer"><Link href="/">Voltar ao início</Link></footer>
  </main>
}
