export type Categoria = 'fechaduras' | 'acessorios' | 'pecas'

export interface ProdutoCatalogo {
  codigo: string
  nome: string
  categoria: Categoria
  /** Foto do produto (WebP em assets/images-convertidas-webp/imagens-cards-produtos). */
  imagem?: string
  /** Mostra o selo "Em estoque" no modal. */
  emEstoque?: boolean
  /** Lista de "Principais Características" do modal. Sem ela, o modal convida a falar com a equipe. */
  caracteristicas?: string[]
  /** Arquivos para download no modal. Sem arquivo, o botão leva ao formulário de contato. */
  downloads?: Partial<Record<'fichaTecnica' | 'manual' | 'desenhoTecnico', string>>
}

export const filtros: { id: Categoria | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'fechaduras', label: 'Fechaduras' },
  { id: 'acessorios', label: 'Acessórios' },
  { id: 'pecas', label: 'Peças' },
]

/** Quantos cards cabem em uma página (2 linhas de 4 no desktop, como no Figma). */
export const PRODUTOS_POR_PAGINA = 8

/**
 * Fotos dos cards. Cada arquivo começa com o código do produto (ex.: "SFP0025-fechadura-....webp"),
 * então a foto é encontrada pelo código, sem precisar importar uma por uma.
 */
const fotos = import.meta.glob<string>('../../assets/images-convertidas-webp/imagens-cards-produtos/*.webp', {
  eager: true,
  import: 'default',
})

function fotoDoProduto(codigo: string) {
  const caminho = Object.keys(fotos).find((arquivo) => arquivo.split('/').pop()?.startsWith(`${codigo}-`))
  return caminho ? fotos[caminho] : undefined
}

/**
 * Catálogo vindo de imagens-cards-produtos/lista-de-produtos.csv (mesma ordem).
 * Nomes com acentuação corrigida. Categorias:
 * - Fechaduras: fechaduras completas (SFP).
 * - Acessórios: capas, acabamento e maçaneta.
 * - Peças: máquinas, cilindro, chapas, kits de embreagem e módulos.
 */
const lista: Omit<ProdutoCatalogo, 'imagem' | 'emEstoque'>[] = [
  { codigo: 'SFP0023', nome: 'Fechadura HT Magnética Euro Cor 626 GRA c/ Máquina', categoria: 'fechaduras' },
  {
    codigo: 'SFP0025',
    nome: 'Fechadura HT Euro RFID Trillium Cor 626 GRA c/ Máquina',
    categoria: 'fechaduras',
    // Características do layout "Modal aberto" no Figma.
    caracteristicas: [
      'Tecnologia RFID / Bluetooth (Mobile Access)',
      'Padrão Euro de Segurança',
      'Acabamento em Aço Inoxidável 304',
      'Registro de Auditoria de 2000 Eventos',
    ],
  },
  { codigo: 'SFC0011', nome: 'Acabamento Leitor Fechadura Advance Trillium Cor 626 GRA', categoria: 'acessorios' },
  { codigo: 'SFC0020', nome: 'Contra Chapa ANSI 626 Esquerda', categoria: 'pecas' },
  { codigo: 'SFC0021', nome: 'Contra Chapa ANSI 626 Direita', categoria: 'pecas' },
  { codigo: 'SFC0018', nome: 'Chapa Testa ANSI 01 626', categoria: 'pecas' },
  { codigo: 'SFC0019', nome: 'Cilindro 6023-7023 para Máquina Euro Cor 626 CRA', categoria: 'pecas' },
  { codigo: 'SFC0014', nome: 'Capa do Leitor Fechadura Magnética Cor 626 CRA', categoria: 'acessorios' },
  { codigo: 'SFC0015', nome: 'Capa do Leitor Fechadura Trillium RFID Cor 626 CRA', categoria: 'acessorios' },
  { codigo: 'SFC0013', nome: 'Capa de Bateria HT Trillium 626', categoria: 'acessorios' },
  { codigo: 'SFC0030', nome: 'Maçaneta Granada CRA 626', categoria: 'acessorios' },
  { codigo: 'SFC0027', nome: 'Kit Embreagem Fechadura HT34 RFID ANSI', categoria: 'pecas' },
  { codigo: 'SFC0031', nome: 'Máquina ANSI LH Esquerda', categoria: 'pecas' },
  { codigo: 'SFC0032', nome: 'Máquina ANSI RH Direita', categoria: 'pecas' },
  { codigo: 'SFC0033', nome: 'Máquina Euro PI 626', categoria: 'pecas' },
  { codigo: 'SFC0036', nome: 'Módulo Controle Fechadura ADV BTLE', categoria: 'pecas' },
  { codigo: 'SFC0017', nome: 'Capa Vedação Fechadura', categoria: 'acessorios' },
  { codigo: 'SFC0028', nome: 'Kit Embreagem Advance', categoria: 'pecas' },
  { codigo: 'SFC0037', nome: 'Módulo de Bateria HT24', categoria: 'pecas' },
  { codigo: 'SFC0040', nome: 'Módulo Leitor HT RFID Trillium', categoria: 'pecas' },
  { codigo: 'SFC0038', nome: 'Módulo Leitor RFID Trillium Fechadura Advance', categoria: 'pecas' },
  { codigo: 'SFC0035', nome: 'Módulo de Controle HT24', categoria: 'pecas' },
  { codigo: 'SFC0039', nome: 'Módulo Leitor HT24 Magnético', categoria: 'pecas' },
]

export const produtosCatalogo: ProdutoCatalogo[] = lista.map((produto) => ({
  ...produto,
  imagem: fotoDoProduto(produto.codigo),
  // TODO: confirmar o estoque real de cada item; por enquanto todos aparecem como no Figma.
  emEstoque: true,
}))
