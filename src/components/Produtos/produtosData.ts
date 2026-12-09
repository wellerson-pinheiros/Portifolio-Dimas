import iconeAcessos from '../../assets/figma/produtos/icone-acessos.png'
import iconeCofre from '../../assets/figma/produtos/icone-cofre.png'
import iconeEnergia from '../../assets/figma/produtos/icone-energia.png'

export interface Produto {
  id: number
  icon: string
  /** Título em duas linhas, como no Figma. */
  title: [string, string]
  items: string[]
}

export const produtos: Produto[] = [
  {
    id: 1,
    icon: iconeAcessos,
    title: ['Gestão Avançada', 'de Acessos'],
    items: [
      'Tecnologia RFID e Bluetooth (Mobile Access)',
      'Padrão global de segurança hoteleira',
      'Compatibilidade com os principais PMS',
      'Registro de auditoria detalhado',
    ],
  },
  {
    id: 2,
    icon: iconeCofre,
    title: ['Proteção para Pertences', 'de Hóspedes'],
    items: [
      'Modelos compactos e design robusto',
      'Senha eletrônica de fácil operação',
      'Sistema de abertura de emergência para a equipe',
      'Maior tranquilidade durante a estadia',
    ],
  },
  {
    id: 3,
    icon: iconeEnergia,
    title: ['Eficiência e Economia', 'de Energia'],
    items: [
      'Ativação da energia apenas com o cartão do quarto',
      'Redução de até 30% nos custos elétricos',
      'Desligamento automático de AC e luzes',
      'Solução sustentável para o hotel',
    ],
  },
]
