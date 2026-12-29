import { useEffect, useMemo, useState } from 'react'
import { pecas, filtros, wa } from './data/pecas'
import type { FiltroId } from './data/pecas'
import Lightbox from './components/Lightbox'

const WA_GERAL = wa('Olá! Vi o catálogo da Jacy Navegantes e quero saber mais sobre as bolsas de miçangas feitas à mão.')

// Marquee: a sequência se repete vezes suficientes para a trilha cobrir a tela
// inteira em qualquer largura; a animação anda exatamente uma sequência
// (ver @keyframes rola em styles.css), então o loop não tem buraco nem salto.
const MARQUEE_SEQ = 'feito à mão ✦ exclusividade ✦ charme ✦ Barreirinhas ✦ miçanga a miçanga ✦'
const MARQUEE_REPS = 8

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [filtro, setFiltro] = useState<FiltroId>('todas')
  const [lb, setLb] = useState<number | null>(null) // índice dentro da lista filtrada
  const [faq, setFaq] = useState(0)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const lista = useMemo(() => filtro === 'todas' ? pecas : pecas.filter(p => p.cat === filtro), [filtro])

  return (
    <>
      <header className={`hdr ${scrolled ? 'frost' : ''}`}>
        <a className="brand" href="#topo" aria-label="Jacy Navegantes — início">
          <img src="/img/logo.png" alt="Jacy Navegantes" />
        </a>
        <nav>
          <a href="#processo">O processo</a>
          <a href="#marca">A marca</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#encomendar">Como encomendar</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="btn btn-navy hdr-cta" href={WA_GERAL} target="_blank" rel="noreferrer">WhatsApp</a>
      </header>

      <main id="topo">
        {/* HERO editorial dividido — foto real à direita, título serifado à esquerda */}
        <section className="hero">
          <div className="hero-txt">
            <p className="eyebrow">Handmade · Barreirinhas — MA ⚓</p>
            <h1><span>Bolsas de miçangas,</span><em>feitas à mão</em><span>uma a uma.</span></h1>
            <p className="hero-sub">Feitas para quem busca exclusividade e charme. Cada peça nasce conta a conta <span className="hide-m">no ateliê da Jacy Navegantes, </span>em Barreirinhas<span className="hide-m">, nos Lençóis Maranhenses</span>.</p>
            <div className="hero-btns">
              <a className="btn btn-navy" href="#catalogo">Ver o catálogo</a>
              <a className="btn btn-line" href={WA_GERAL} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
            </div>
            <p className="hero-note">Valor sob consulta · <span className="hide-m">atendimento pelo </span>WhatsApp (98) 99161-0870</p>
          </div>
          <div className="hero-foto">
            <picture>
              {/* celular alto: a hero ocupa a tela e o espaço da foto fica
                  quase quadrado — a foto portrait encaixa sem zoom excessivo */}
              <source media="(max-width: 760px) and (min-height: 790px)" srcSet="/img/hero.webp" />
              <source media="(max-width: 760px)" srcSet="/img/hero-mobile.webp" />
              <img src="/img/hero.webp" alt="Bolsa de miçangas em tom pérola creme, com alça de mão e alça longa, sobre fundo preto" fetchPriority="high" />
            </picture>
            <span className="hero-tag">Peça real do ateliê · @jacynavegantes_</span>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: MARQUEE_REPS }, (_, i) => (
              <span key={i} className="marquee-seq">{MARQUEE_SEQ}</span>
            ))}
          </div>
        </div>

        <section id="processo" className="processo">
          <img src="/img/DBhVSW3y_VF.webp" alt="Bolsa azul royal de miçangas com alça de mão, alça longa e detalhe dourado, sobre fundo escuro" loading="lazy" style={{ objectPosition: 'center 58%' }} />
          <div className="processo-txt">
            <p className="eyebrow claro">O processo</p>
            <h2>“E assim nasce mais uma”</h2>
            <p>Miçanga a miçanga, a trama vai ganhando forma nas mãos da artesã — o estalo das contas, o brilho que encontra a delicadeza, e de repente a peça está pronta para sair do ateliê e ganhar o mundo, de Barreirinhas para onde você for.</p>
            <a className="btn btn-gold" href="#catalogo" onClick={() => setFiltro('atelie')}>Acompanhar o ateliê</a>
          </div>
        </section>


        <section id="marca" className="marca">
          <div className="marca-foto">
            <img src="/img/DPGpFU6jJeo.webp" alt="Mãos segurando bolsa de miçangas transparentes recém-feita" loading="lazy" />
            <img className="marca-foto-2" src="/img/DO9fdqhj87x.webp" alt="Peça rosa translúcida recém-terminada" loading="lazy" />
          </div>
          <div className="marca-txt">
            <p className="eyebrow">A marca</p>
            <h2>Exclusividade que se carrega na mão</h2>
            <p>A Jacy Navegantes é um ateliê de bolsas femininas de miçangas feitas à mão em Barreirinhas/MA. Nada de linha de produção: cada bolsa é tramada conta a conta, com pérolas e miçangas que viram peça única — do porta-cartões à bolsa de festa.</p>
            <p>É a própria bio da marca que resume: <em>“Handmade. Feitas para quem busca exclusividade e charme.”</em> ⚓</p>
            <ul className="marca-lista">
              <li><strong>Feito à mão</strong> — trama manual, peça a peça</li>
              <li><strong>Peças autorais</strong> — cores e formatos do ateliê</li>
              <li><strong>De Barreirinhas</strong> — direto dos Lençóis Maranhenses</li>
            </ul>
            <a className="btn btn-line" href="https://www.instagram.com/jacynavegantes_/" target="_blank" rel="noreferrer">Ver no Instagram</a>
          </div>
        </section>

        <section id="catalogo" className="catalogo">
          <div className="sec-head">
            <p className="eyebrow">Catálogo</p>
            <h2>Peças do ateliê</h2>
            <p className="sec-sub">Fotos reais das peças publicadas no Instagram da marca. Como cada peça é feita à mão, o valor é sob consulta e a disponibilidade é confirmada no WhatsApp.</p>
          </div>
          <div className="filtros" role="tablist" aria-label="Filtrar peças">
            {filtros.map(f => (
              <button key={f.id} role="tab" aria-selected={filtro === f.id}
                className={`filtro ${filtro === f.id ? 'on' : ''}`} onClick={() => setFiltro(f.id)}>
                {f.label} <small>{f.id === 'todas' ? pecas.length : pecas.filter(p => p.cat === f.id).length}</small>
              </button>
            ))}
          </div>
          <div className="grade">
            {lista.map((p, i) => (
              <article key={p.id} className="card">
                <button className="card-foto" onClick={() => setLb(i)} aria-label={`Ampliar foto: ${p.titulo}`}>
                  <img src={p.img} alt={p.titulo} loading="lazy" />
                  <span className="card-zoom">Ampliar +</span>
                </button>
                <div className="card-info">
                  <h3>{p.titulo}</h3>
                  <p>{p.desc}</p>
                  <div className="card-rodape">
                    <span className="valor">Valor sob consulta</span>
                    <a className="btn btn-gold btn-sm" target="_blank" rel="noreferrer"
                       href={wa(`Olá! Vi a peça "${p.titulo}" no catálogo da Jacy Navegantes e quero saber o valor e a disponibilidade.`)}>WhatsApp</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="catalogo-nota">Não achou a cor que procura? Chame no WhatsApp e pergunte pelas peças e encomendas do momento.</p>
        </section>

        <section id="encomendar" className="encomendar">
          <div className="sec-head">
            <p className="eyebrow">Como encomendar</p>
            <h2>Três passos, sem complicação</h2>
          </div>
          <ol className="passos">
            <li><span>01</span><h3>Escolha a peça</h3><p>Navegue pelo catálogo e toque na foto para ver de perto. Anote a que fez seu coração bater mais forte.</p></li>
            <li><span>02</span><h3>Chame no WhatsApp</h3><p>Toque no botão da peça — a mensagem já vai pronta, citando o modelo que você escolheu.</p></li>
            <li><span>03</span><h3>Confirme os detalhes</h3><p>Valor, disponibilidade ou encomenda são combinados direto com a Jacy, na conversa.</p></li>
          </ol>
        </section>

        <section className="faq">
          <div className="sec-head">
            <p className="eyebrow">Perguntas frequentes</p>
            <h2>Antes de chamar</h2>
          </div>
          {([
            ['Qual é o preço das bolsas?', 'O valor é sob consulta: cada peça é feita à mão e o preço é informado direto no WhatsApp (98) 99161-0870, junto com a disponibilidade.'],
            ['As peças são mesmo feitas à mão?', 'Sim. As bolsas e porta-cartões são tramados à mão, miçanga a miçanga, no ateliê em Barreirinhas/MA — é o “handmade” da marca.'],
            ['A peça do catálogo está disponível?', 'As fotos são de peças reais já produzidas pelo ateliê. Como são peças artesanais, confirme no WhatsApp se aquela está disponível ou se pode ser encomendada.'],
            ['Posso pedir outra cor?', 'Pergunte no WhatsApp: cores e encomendas são combinadas direto com a artesã, conforme as miçangas e a agenda do ateliê.'],
            ['Onde fica a Jacy Navegantes?', 'Em Barreirinhas/MA, porta de entrada dos Lençóis Maranhenses. O atendimento e as encomendas acontecem pelo WhatsApp e pelo Instagram @jacynavegantes_.'],
          ] as [string, string][]).map(([q, a], i) => (
            <div key={q} className={`faq-item ${faq === i ? 'open' : ''}`}>
              <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}>{q}<span>{faq === i ? '−' : '+'}</span></button>
              {faq === i && <p>{a}</p>}
            </div>
          ))}
        </section>

        <section id="contato" className="contato">
          <img className="contato-logo" src="/img/logo.png" alt="Jacy Navegantes" />
          <h2>Sua próxima bolsa pode nascer aqui</h2>
          <p>Chame no WhatsApp, conte qual peça você viu e combine os detalhes direto com o ateliê.</p>
          <div className="hero-btns centro">
            <a className="btn btn-navy" href={WA_GERAL} target="_blank" rel="noreferrer">WhatsApp (98) 99161-0870</a>
            <a className="btn btn-line" href="https://www.instagram.com/jacynavegantes_/" target="_blank" rel="noreferrer">Instagram @jacynavegantes_</a>
          </div>
          <p className="contato-local">Barreirinhas · Maranhão ⚓</p>
        </section>
      </main>

      <footer>
        <span>Jacy Navegantes — bolsas de miçangas feitas à mão</span>
        <span>Barreirinhas/MA · @jacynavegantes_ · (98) 99161-0870</span>
      </footer>

      <a className="wa-float" href={WA_GERAL} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.2-2.8-1.2-4.3C7.8 10.6 11.5 7 16 7s8.2 3.6 8.2 8.1-3.7 9.7-8.2 9.7zm4.5-7.2c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-2.3-1.1-3.8-2.4-4.7-4-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.1-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9 1.2 2.3 2.8 4 4.9 5.2 1.8 1 2.5 1.1 3.3.9.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z"/></svg>
      </a>

      {lb !== null && <Lightbox items={lista} index={lb} setIndex={setLb} close={() => setLb(null)} />}
    </>
  )
}
