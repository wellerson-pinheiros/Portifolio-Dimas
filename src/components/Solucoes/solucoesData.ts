import suporte from '../../assets/figma/solucoes/suporte.png'
import upgrades from '../../assets/figma/solucoes/upgrades.png'
import projetos from '../../assets/figma/solucoes/projetos.png'
import iconesSuporte from '../../assets/figma/solucoes/icones-suporte.svg'
import iconeUpgradesSeta from '../../assets/figma/solucoes/icone-upgrades-seta.svg'
import iconesUpgrades from '../../assets/figma/solucoes/icones-upgrades.svg'
import iconeTreinamento from '../../assets/figma/solucoes/icone-treinamento.svg'

/** Recorte da foto dentro da moldura 397 × 259, em % (valores do Figma). */
export interface ImageCrop {
  width: number
  height: number
  left: number
  top: number
}

/** Ícone do rodapé do card, com o tamanho original do SVG. */
export interface SolucaoIcon {
  src: string
  width: number
  height: number
}

export interface Solucao {
  id: number
  title: string
  image: string
  imageAlt: string
  crop: ImageCrop
  items: string[]
  icons: SolucaoIcon[]
}

export const solucoes: Solucao[] = [
  {
    id: 1,
    title: 'Suporte e manutenção',
    image: suporte,
    imageAlt: 'Técnico da Dimas fazendo a manutenção de uma fechadura eletrônica de hotel',
    crop: { width: 102.35, height: 172, left: -1.18, top: -20.42 },
    items: ['Manutenção Preventiva e Corretiva', 'Suporte Remoto e Presencial', 'Visitas Técnicas Programadas'],
    icons: [{ src: iconesSuporte, width: 76, height: 30 }],
  },
  {
    id: 2,
    title: 'Upgrades e Modernização',
    image: upgrades,
    imageAlt: 'Técnico da Dimas atualizando o sistema de uma fechadura com um tablet',
    crop: { width: 127.35, height: 214, left: -14.78, top: -22.46 },
    items: [
      'Instalação de Kits RFID (Proximidade)',
      'Atualização de Sistemas (Software)',
      'Substituição de Leitores de Elevador',
    ],
    icons: [
      { src: iconeUpgradesSeta, width: 30, height: 30 },
      { src: iconesUpgrades, width: 47, height: 30 },
    ],
  },
  {
    id: 3,
    title: 'Projetos e Treinamento',
    image: projetos,
    imageAlt: 'Técnico da Dimas treinando a equipe de recepção de um hotel',
    crop: { width: 121.99, height: 205, left: -19.97, top: -8.53 },
    items: [
      'Furação e Montagem Profissional',
      'Configuração de Redes de Acesso',
      'Capacitação de Equipes Hoteleiras',
    ],
    icons: [{ src: iconeTreinamento, width: 40, height: 40 }],
  },
]
