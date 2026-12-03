'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowRight, Heart, ImagePlus } from 'lucide-react'

const relationships = [
  { label: 'Minha mãe', name: 'sua mãe' },
  { label: 'Meu pai', name: 'seu pai' },
  { label: 'Meu companheiro ou companheira', name: 'seu amor' },
  { label: 'Meu filho ou filha', name: 'seu filho ou filha' },
  { label: 'Meu avô ou minha avó', name: 'seu avô ou sua avó' },
  { label: 'Outro familiar ou amigo', name: 'essa pessoa especial' },
]
const pixCode = '00020101021226580014BR.GOV.BCB.PIX0136a18a6815-1ab0-4e94-b20f-55d5fbb3ac9e5204000053039865802BR5918FABRICIO MANTOVANI6008MACAUBAS62070503***6304AD2D'
const plans = [
  { name: 'Homenagem Simples', description: 'Uma despedida linda e emocionante, com o ente querido sendo recebido por Jesus em uma cena de luz, paz e fé.', oldPrice: 'R$ 75,00', price: 'R$ 34,90', video: '/assets/simple.mp4' },
  { name: 'Homenagem Especial', description: 'Uma linda e emocionante despedida, mostrando o ente querido sendo recebido por Jesus em uma cena de luz, paz e acolhimento. Uma forma delicada de eternizar a fé e o amor.', oldPrice: 'R$ 97,90', price: 'R$ 54,90', video: '/assets/special.mp4' },
]

export function TributeFlow() {
  const [step, setStep] = useState(0)
  const [person, setPerson] = useState(relationships[0])
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoUrl, setPhotoUrl] = useState('')
  const [error, setError] = useState('')
  const [plan, setPlan] = useState(plans[0])
  const fileInput = useRef<HTMLInputElement>(null)
  const changeStep = (next: number) => { setStep(next); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const selectPhoto = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Escolha um arquivo de imagem.'); return }
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    setPhoto(file); setPhotoUrl(URL.createObjectURL(file)); setError('')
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
        <input ref={fileInput} type="file" accept="image/*" aria-label="Escolher foto da galeria" className="sr-only" onChange={event => selectPhoto(event.target.files?.[0])} />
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
        <h2>{item.name}</h2><p>{item.description}</p>
        {index === 1 && <p className="gift"><strong>Brinde especial:</strong> Na compra da sua homenagem, você recebe uma foto digital exclusiva!</p>}
        <div className="old-price">De {item.oldPrice}</div><div className="price">Por {item.price}</div>
        <button className="next-button plan-button" onClick={() => { setPlan(item); changeStep(3) }}>Quero Minha Homenagem</button>
      </article>)}</div>
      <div className="story"><p>Imagina a paz de saber que a pessoa que você tanto amou agora está sendo recebida com amor e carinho?</p><p>É exatamente esse sentimento que essa homenagem transmite.</p><p>Uma imagem que conforta, que traz fé e que você vai querer guardar para sempre.</p></div>
      <img className="how-image" src="/assets/how-it-works.png" alt="Como funciona: homenagem simples em 4 passos" />
      <section className="reviews"><h2>Depoimentos</h2><p>Deslize para o lado para ver as mensagens de quem já recebeu sua homenagem.</p><div className="review-list">{[1,2,3,4].map(n => <img key={n} src={`/assets/review-${n}.jpeg`} alt={`Depoimento de cliente ${n}`} />)}</div></section>
      <button className="back-button full" onClick={() => changeStep(1)}>Voltar</button>
    </>}
    {step === 3 && <>
      <div className="eyebrow">PAGAMENTO VIA PIX</div>
      <h1 className="plans-heading">Sua homenagem especial</h1>
      <div className="payment-card"><h2>{plan.name}</h2><p>Valor da homenagem</p><div className="price">{plan.price}</div>
        <div className="notice" role="status"><strong>Pagamento ainda não disponível</strong><p>Esta é uma prévia. A foto e o pedido ainda não são enviados, e o pagamento não é confirmado automaticamente. Não faça o pagamento até que o recebimento dos pedidos seja configurado.</p></div>
        <label htmlFor="pix-code">Código Pix informado</label><textarea id="pix-code" readOnly value={pixCode} rows={4} />
        <p className="pix-note">O código não contém valor. O valor deverá ser informado no aplicativo do banco quando o pagamento estiver disponível.</p>
      </div>
      <button className="back-button full" onClick={() => changeStep(2)}>Voltar às homenagens</button>
    </>}
    <footer className="flow-footer"><Link href="/">Voltar ao início</Link></footer>
  </main>
}
