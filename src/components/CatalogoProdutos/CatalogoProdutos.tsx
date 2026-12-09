import { useRef, useState } from 'react'
import setaPaginacao from '../../assets/figma/catalogo/seta-paginacao.png'
import ProdutoCatalogoCard from './ProdutoCatalogoCard'
import ModalProduto from './ModalProduto'
import { filtros, PRODUTOS_POR_PAGINA, produtosCatalogo, type Categoria, type ProdutoCatalogo } from './catalogoData'

/**
 * Seção "Nossos Produtos" da página de produtos (Figma: frame "Produtos").
 * Título + filtros, grade de cards e paginação.
 * Grade: 1 coluna no mobile, 2 no tablet, 3 no laptop e 4 no desktop.
 */
function CatalogoProdutos() {
  const [filtro, setFiltro] = useState<Categoria | 'todos'>('todos')
  const [pagina, setPagina] = useState(1)
  const secaoRef = useRef<HTMLElement>(null)
  const [produtoAberto, setProdutoAberto] = useState<ProdutoCatalogo | null>(null)

  const filtrados = filtro === 'todos' ? produtosCatalogo : produtosCatalogo.filter((p) => p.categoria === filtro)
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / PRODUTOS_POR_PAGINA))
  const paginaAtual = Math.min(pagina, totalPaginas)
  const visiveis = filtrados.slice((paginaAtual - 1) * PRODUTOS_POR_PAGINA, paginaAtual * PRODUTOS_POR_PAGINA)

  // Troca de página e volta para o topo do catálogo.
  const irParaPagina = (numero: number) => {
    setPagina(numero)
    secaoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const escolherFiltro = (id: Categoria | 'todos') => {
    setFiltro(id)
    setPagina(1)
  }

  return (
    <section ref={secaoRef} aria-labelledby="catalogo-titulo" className="scroll-mt-[120px] px-[16px] text-white">
      <div className="mx-auto flex max-w-[1643px] flex-col gap-[clamp(32px,3.5vw,68px)]">
        {/* Título e filtros */}
        <div className="flex flex-col items-center gap-[24px] text-center laptop:flex-row laptop:items-center laptop:justify-between laptop:text-left">
          <div className="flex flex-col gap-[clamp(12px,0.9vw,17px)]">
            <h1 id="catalogo-titulo" className="font-display text-[clamp(28px,2vw,38px)] font-bold tracking-[-0.02em]">
              Nossos Produtos
            </h1>
            <p className="font-display max-w-[340px] text-[clamp(16px,1.05vw,20px)] leading-[25px] tracking-[-0.02em]">
              Encontre tudo o que você precisa para sistemas de controle de acesso
            </p>
          </div>

          <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap justify-center gap-[clamp(10px,0.8vw,15px)]">
            {filtros.map(({ id, label }) => {
              const ativo = filtro === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => escolherFiltro(id)}
                  className={`font-display h-[clamp(48px,3.5vw,67px)] cursor-pointer rounded-[15px] border-2 border-solid border-[#3484f7] px-[clamp(20px,1.8vw,34px)] text-[clamp(17px,1.3vw,25px)] tracking-[0.02em] text-white shadow-[5px_5px_4.87px_rgba(0,0,0,0.25)] transition-colors ${
                    ativo ? 'bg-[#3484f7]' : 'bg-[#101127] hover:bg-[#3484f7]/20'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Cards */}
        {visiveis.length > 0 ? (
          <ul className="grid grid-cols-1 justify-items-center gap-x-[clamp(24px,4vw,77px)] gap-y-[clamp(32px,4.4vw,92px)] tablet:grid-cols-2 laptop:grid-cols-3 desktop:grid-cols-4">
            {visiveis.map((produto) => (
              <li key={produto.codigo} className="w-full max-w-[353px]">
                <ProdutoCatalogoCard produto={produto} onVerProduto={setProdutoAberto} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-display py-[48px] text-center text-[18px] text-[#d9d9d9]">
            Nenhum produto nesta categoria por enquanto.
          </p>
        )}

        {/* Paginação */}
        <nav aria-label="Paginação" className="flex justify-center">
          <div className="flex h-[clamp(60px,4vw,77px)] items-center gap-[clamp(16px,1.5vw,30px)] rounded-[15px] border-2 border-solid border-[#3484f7] bg-[#101127] px-[20px]">
            <button
              type="button"
              aria-label="Página anterior"
              disabled={paginaAtual === 1}
              onClick={() => irParaPagina(paginaAtual - 1)}
              className="grid size-[32px] cursor-pointer place-items-center disabled:cursor-default disabled:opacity-40"
            >
              <img src={setaPaginacao} alt="" aria-hidden="true" className="size-[15px]" />
            </button>

            <ul className="flex items-center gap-[clamp(16px,1.5vw,30px)]">
              {Array.from({ length: totalPaginas }, (_, index) => index + 1).map((numero) => (
                <li key={numero}>
                  <button
                    type="button"
                    aria-label={`Página ${numero}`}
                    aria-current={numero === paginaAtual ? 'page' : undefined}
                    onClick={() => irParaPagina(numero)}
                    className={`font-display grid size-[25px] cursor-pointer place-items-center rounded-[5px] text-[20px] font-medium text-white [text-shadow:2px_1px_4px_rgba(0,0,0,0.8)] ${
                      numero === paginaAtual ? 'bg-[#3484f7]' : 'bg-[#3484f7]/40 hover:bg-[#3484f7]/70'
                    }`}
                  >
                    {numero}
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              aria-label="Próxima página"
              disabled={paginaAtual === totalPaginas}
              onClick={() => irParaPagina(paginaAtual + 1)}
              className="grid size-[32px] cursor-pointer place-items-center disabled:cursor-default disabled:opacity-40"
            >
              <img src={setaPaginacao} alt="" aria-hidden="true" className="size-[15px] rotate-180" />
            </button>
          </div>
        </nav>
      </div>

      <ModalProduto produto={produtoAberto} onFechar={() => setProdutoAberto(null)} />
    </section>
  )
}

export default CatalogoProdutos
