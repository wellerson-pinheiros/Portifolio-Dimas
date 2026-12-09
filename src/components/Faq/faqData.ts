export interface FaqItem {
  id: string
  question: string
  answer: string
}

/**
 * Perguntas do FAQ (Figma: "Wireframe - FAQ").
 * Só a primeira resposta veio do wireframe; as demais são textos provisórios para revisar com o cliente.
 */
export const faqItems: FaqItem[] = [
  {
    id: 'cidades',
    question: 'Vocês atendem em quais cidades?',
    answer: 'Atendemos presencialmente em todo o Brasil e oferecemos suporte remoto para qualquer região.',
  },
  {
    id: 'tempo-instalacao',
    question: 'Quanto tempo leva a instalação das fechaduras?',
    answer:
      'O prazo depende da quantidade de portas e do tipo de fechadura. Após a avaliação técnica, enviamos um cronograma planejado para interferir o mínimo possível na operação.',
  },
  {
    id: 'pms',
    question: 'As fechaduras Onity funcionam com o meu sistema de gestão (PMS)?',
    answer:
      'As soluções Onity são compatíveis com os principais sistemas de gestão hoteleira do mercado. Nossa equipe confirma a integração com o seu sistema durante a avaliação.',
  },
  {
    id: 'manutencao',
    question: 'Vocês fazem manutenção em fechaduras já instaladas?',
    answer:
      'Sim. Realizamos manutenção preventiva e corretiva em fechaduras Onity já instaladas, com peças originais e visitas técnicas programadas.',
  },
  {
    id: 'suporte-remoto',
    question: 'Como funciona o suporte remoto?',
    answer:
      'Nossa equipe acessa e orienta a configuração do sistema à distância, resolvendo boa parte das demandas sem a necessidade de uma visita presencial.',
  },
  {
    id: 'bateria',
    question: 'O que acontece se a bateria da fechadura acabar?',
    answer:
      'A fechadura avisa quando a bateria está fraca, e a equipe do hotel pode abri-la com o dispositivo de emergência. Orientamos a troca preventiva durante a manutenção.',
  },
]
