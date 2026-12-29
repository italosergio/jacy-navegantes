// Fotos reais do Instagram @jacynavegantes_ (capas dos posts/reels).
// Descrições apenas pelo que se vê na foto e nas legendas — sem modelo,
// material, tamanho ou preço inventados. Valor sempre sob consulta.
export type Categoria = 'bolsas' | 'porta-cartoes' | 'atelie'

export interface Peca {
  id: string
  cat: Categoria
  titulo: string
  img: string
  post: string
  desc: string
  reel?: boolean
}

export type FiltroId = 'todas' | Categoria

export interface Filtro {
  id: FiltroId
  label: string
}

export const WHATS = '5598991610870'
export const wa = (msg: string): string =>
  `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`

export const pecas: Peca[] = [
  { id:'perola-creme', cat:'bolsas', titulo:'Bolsa de pérolas creme', img:'/img/C9QLJLFPHBX.webp', post:'C9QLJLFPHBX',
    desc:'Miçangas em tom pérola, alça de mão e alça longa, sobre fundo preto.' },
  { id:'azul-royal', cat:'bolsas', titulo:'Bolsa azul royal', img:'/img/DBhVSW3y_VF.webp', post:'DBhVSW3y_VF',
    desc:'Azul intenso, alça de mão e alça longa da própria trama, detalhe dourado na frente.' },
  { id:'triangular-branca', cat:'bolsas', titulo:'Bolsa triangular branca', img:'/img/DIWP4FlM5IF.webp', post:'DIWP4FlM5IF',
    desc:'Formato triangular em miçangas brancas/transparentes, alça longa. Na legenda de abr/2025 constava como disponível — confirme a disponibilidade atual.' },
  { id:'caramelo', cat:'bolsas', titulo:'Bolsa caramelo de contas ovais', img:'/img/DPsFBnOjF4D.webp', post:'DPsFBnOjF4D',
    desc:'Contas ovais em tom caramelo/âmbar, alça longa da própria trama, fotografada sobre madeira.' },
  { id:'preta-alca-longa', cat:'bolsas', titulo:'Bolsa preta de alça longa', img:'/img/DBWGAthOnwD.webp', post:'DBWGAthOnwD',
    desc:'Bolsa preta/grafite em formato retangular, com alça longa de miçangas.' },
  { id:'escura-corrente', cat:'bolsas', titulo:'Bolsa escura com corrente dourada', img:'/img/DAf-m4EuyYE.webp', post:'DAf-m4EuyYE',
    desc:'Tom escuro azulado/preto, alça de mão e corrente dourada removível na foto.' },
  { id:'branca-no-corpo', cat:'bolsas', titulo:'Bolsa branca transversal', img:'/img/DAUVzI2MSGL.webp', post:'DAUVzI2MSGL',
    desc:'Branca, usada transversal com corrente dourada — para ver a peça no corpo.' },
  { id:'azul-claro', cat:'bolsas', titulo:'Bolsa azul-claro', img:'/img/C9lInXQuHVq.webp', post:'C9lInXQuHVq',
    desc:'Azul vibrante translúcido, alça de mão e alça longa.' },
  { id:'envelope-perolas', cat:'bolsas', titulo:'Bolsa envelope com pérolas', img:'/img/DDsRwS0v26a.webp', post:'DDsRwS0v26a', reel:true,
    desc:'Envelope em tons claros com pérolas e corrente, segundo a legenda do reel.' },
  { id:'grafite-corrente', cat:'bolsas', titulo:'Clutch grafite com corrente', img:'/img/DDxIHP5PvGc.webp', post:'DDxIHP5PvGc', reel:true,
    desc:'Formato clutch em grafite, com corrente dourada.' },
  { id:'preta-perolas', cat:'bolsas', titulo:'Bolsa preta de pérolas negras', img:'/img/C9QNFMjPSr7.webp', post:'C9QNFMjPSr7',
    desc:'Pérolas negras redondas, formato retangular e alça longa da própria trama.' },
  { id:'perolas-claras-tampa', cat:'bolsas', titulo:'Bolsa de pérolas claras com tampa', img:'/img/DZC47vFuOVJ.webp', post:'DZC47vFuOVJ', reel:true,
    desc:'Pérolas claras miúdas, tampa frontal e alça longa da própria trama, pendurada na parede.' },
  { id:'porta-cartoes', cat:'porta-cartoes', titulo:'Porta-cartões de miçangas', img:'/img/C9xCWqpuERt.webp', post:'C9xCWqpuERt',
    desc:'Dois porta-cartões na foto: um branco pérola e um rosa pink.' },
  { id:'transparente-maos', cat:'atelie', titulo:'Peça transparente nas mãos', img:'/img/DPGpFU6jJeo.webp', post:'DPGpFU6jJeo', reel:true,
    desc:'Bolsa de miçangas transparentes segurada nas mãos, direto do processo no ateliê.' },
  { id:'rosa-nascimento', cat:'atelie', titulo:'Peça rosa recém-nascida', img:'/img/DO9fdqhj87x.webp', post:'DO9fdqhj87x', reel:true,
    desc:'Peça rosa translúcida recém-terminada — “e assim nasce mais uma”, na legenda.' },
  { id:'amarela-companhia', cat:'atelie', titulo:'Bolsa amarela em boa companhia', img:'/img/DQPRI8_EVjV.webp', post:'DQPRI8_EVjV',
    desc:'Bolsa amarela/âmbar fotografada no Sítio Paraíso do Caju, com visita ilustre.' },
]

export const filtros: Filtro[] = [
  { id:'todas', label:'Todas' },
  { id:'bolsas', label:'Bolsas' },
  { id:'porta-cartoes', label:'Porta-cartões' },
  { id:'atelie', label:'No ateliê' },
]
