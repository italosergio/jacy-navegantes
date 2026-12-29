import { useEffect, useCallback } from 'react'
import type { MouseEvent } from 'react'
import { wa } from '../data/pecas'
import type { Peca } from '../data/pecas'

interface LightboxProps {
  items: Peca[]
  index: number
  setIndex: (index: number) => void
  close: () => void
}

export default function Lightbox({ items, index, setIndex, close }: LightboxProps) {
  const item = items[index]
  const prev = useCallback(() => setIndex((index - 1 + items.length) % items.length), [index, items.length, setIndex])
  const next = useCallback(() => setIndex((index + 1) % items.length), [index, items.length, setIndex])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [close, prev, next])

  if (!item) return null
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={item.titulo} onClick={close}>
      <button className="lb-x" aria-label="Fechar" onClick={close}>×</button>
      <button className="lb-arrow lb-prev" aria-label="Anterior" onClick={(e: MouseEvent<HTMLButtonElement>) => { e.stopPropagation(); prev() }}>‹</button>
      <figure className="lb-fig" onClick={(e: MouseEvent<HTMLElement>) => { if ((e.target as HTMLElement).closest('figcaption, img')) e.stopPropagation() }}>
        <img src={item.img} alt={item.titulo} />
        <figcaption>
          <strong>{item.titulo}</strong>
          <span>{item.desc}</span>
          <span className="lb-meta">Valor sob consulta · foto do Instagram @jacynavegantes_</span>
          <a className="btn btn-gold" target="_blank" rel="noreferrer"
             href={wa(`Olá! Vi a peça "${item.titulo}" no catálogo da Jacy Navegantes e quero saber o valor e a disponibilidade.`)}>Perguntar no WhatsApp</a>
        </figcaption>
      </figure>
      <button className="lb-arrow lb-next" aria-label="Próxima" onClick={(e: MouseEvent<HTMLButtonElement>) => { e.stopPropagation(); next() }}>›</button>
      <div className="lb-thumbs" onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
        {items.map((p, i) => (
          <button key={p.id} className={i === index ? 'on' : ''} onClick={() => setIndex(i)} aria-label={p.titulo}>
            <img src={p.img} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  )
}
