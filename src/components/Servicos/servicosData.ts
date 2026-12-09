import type { NomeIcone } from './Icone'
import instalacao from '../../assets/images-convertidas-webp/servicos/instalacao-fechaduras.webp'
import elevadores from '../../assets/images-convertidas-webp/servicos/controle-elevadores.webp'
import suporteRemoto from '../../assets/images-convertidas-webp/servicos/suporte-remoto.webp'
import manutencao from '../../assets/images-convertidas-webp/servicos/manutencao.webp'

export interface Servico {
  /** Âncora da seção (ex.: /servicos#elevadores). */
  id: string
  /** Texto do atalho no topo da página. */
  atalho: string
  icone: NomeIcone
  eyebrow: string
  titulo: string
  imagem: string
  imagemAlt: string
  /** Selo sobre a foto. */
  selo: string
  oQueFazemos: string
  /** Parágrafo extra em "Como funciona na prática" (opcional). */
  comoFunciona?: string
  /** Passos numerados de "Como funciona na prática". */
  etapas?: string[]
  /** Cards no lugar das etapas (ex.: preventiva e corretiva). */
  tipos?: { titulo: string; texto: string }[]
  beneficios: string[]
}

export const servicos: Servico[] = [
  {
    id: 'instalacao',
    atalho: 'Instalação de fechaduras',
    icone: 'fechadura',
    eyebrow: '01 · Instalação',
    titulo: 'Instalação de Fechaduras Eletrônicas Onity',
    imagem: instalacao,
    imagemAlt: 'Técnico da DIMAS instalando e testando uma fechadura eletrônica Onity na porta de um quarto de hotel',
    selo: 'Instalação presencial em todo o Brasil',
    oQueFazemos:
      'Implantação completa e profissional de fechaduras inteligentes Onity com tecnologia de abertura por aproximação (cartão RFID).',
    etapas: [
      'Instalação precisa nas portas de apartamentos, suítes ou salas comerciais',
      'Alinhamento mecânico da fechadura e da contra chapa',
      'Calibração dos leitores RFID',
      'Integração com o software de gestão do empreendimento',
    ],
    beneficios: [
      'Abertura rápida e sem contato físico',
      'Fim das chaves mecânicas',
      'Mais segurança contra cópias de chave',
      'Visual sofisticado para o ambiente',
    ],
  },
  {
    id: 'elevadores',
    atalho: 'Elevadores por andar',
    icone: 'elevador',
    eyebrow: '02 · Elevadores',
    titulo: 'Controle de Acesso em Elevadores (Acesso por Andar)',
    imagem: elevadores,
    imagemAlt: 'Técnica especializada fazendo a integração de placas de controle em um painel',
    selo: 'Acesso liberado só aos andares autorizados',
    oQueFazemos:
      'Instalação e integração do leitor Onity dentro das cabines dos elevadores para bloquear e liberar andares de forma seletiva.',
    comoFunciona:
      'O painel do elevador passa a responder exclusivamente à leitura do cartão Onity. Exemplo: o hóspede libera o andar do seu quarto e as áreas comuns, enquanto os demais pavimentos continuam bloqueados.',
    etapas: [
      'O usuário aproxima o cartão do leitor dentro da cabine',
      'O sistema confere as permissões daquele cartão',
      'Só os botões dos andares autorizados são liberados',
    ],
    beneficios: [
      'Controle rigoroso de entrada e saída por pavimento',
      'Mais privacidade e segurança para hóspedes e usuários',
      'Rastreabilidade total da circulação no prédio',
    ],
  },
  {
    id: 'suporte-remoto',
    atalho: 'Suporte remoto',
    icone: 'headset',
    eyebrow: '03 · Resolução à distância',
    titulo: 'Suporte Técnico Remoto Ágil',
    imagem: suporteRemoto,
    imagemAlt: 'Fechadura digital de hotel com um celular exibindo a chave digital',
    selo: 'Suporte remoto com resposta em minutos',
    oQueFazemos:
      'Atendimento técnico remoto especializado para configurar, diagnosticar e corrigir falhas no sistema e nas fechaduras Onity, sem precisar de visita física.',
    etapas: [
      'Você relata o imprevisto: erro na gravação de cartões, falha ou reconfiguração',
      'O especialista DIMAS acessa o sistema direto da nossa base',
      'Ajustes feitos e fechaduras funcionando em poucos minutos',
    ],
    beneficios: [
      'Velocidade máxima na solução de imprevistos',
      'Economia com deslocamento técnico',
      'Operação contínua, sem hóspede esperando na porta',
      'Atendimento direto com quem entende do sistema',
    ],
  },
  {
    id: 'manutencao',
    atalho: 'Manutenção e cobertura',
    icone: 'chave',
    eyebrow: '04 · Manutenção',
    titulo: 'Manutenção Preventiva e Corretiva',
    imagem: manutencao,
    imagemAlt: 'Técnico da DIMAS fazendo o diagnóstico de uma fechadura Onity com um tablet',
    selo: 'Atendimento técnico em todo o Brasil',
    oQueFazemos:
      'Revisão técnica periódica, substituição de componentes desgastados, atualização de firmware e software e assistência técnica completa.',
    tipos: [
      {
        titulo: 'Preventiva',
        texto: 'Visitas programadas para revisar fechaduras, leitores e software antes que as falhas aconteçam.',
      },
      {
        titulo: 'Corretiva',
        texto: 'Atendimento rápido para diagnosticar e resolver falhas, com troca de peças e componentes.',
      },
    ],
    beneficios: [
      'Revisão técnica periódica',
      'Troca de componentes desgastados',
      'Firmware e software sempre atualizados',
      'Prevenção de falhas e mais vida útil',
    ],
  },
]
