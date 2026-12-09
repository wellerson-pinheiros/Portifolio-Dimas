import luzEsquerda from '../../assets/figma/produtos/luz-esquerda.svg'
import ProdutoCard from './ProdutoCard'
import { Link } from 'react-router-dom'
import { produtos } from './produtosData'

/**
 * Seção 3 — "Conheça nossos produtos".
 * Laptop+: três cards em linha.
 * Tablet e mobile: cards em coluna, um embaixo do outro, centralizados.
 */
function Produtos() {
  return (
    <section
      id="produtos"
      aria-labelledby="produtos-titulo"
      className="relative overflow-hidden bg-[#414141] px-[16px] py-[clamp(48px,4vw,60px)] text-center text-white"
    >
      {/* Brilhos azuis das laterais (só laptop+). O da direita é o mesmo desenho espelhado. */}
      <img
        src={luzEsquerda}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-full w-[30.7%] laptop:block"
      />
      <img
        src={luzEsquerda}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[30.7%] -scale-x-100 laptop:block"
      />

      <div className="relative mx-auto flex max-w-[1600px] flex-col items-center gap-[clamp(24px,2.6vw,50px)]">
        <div className="flex flex-col items-center gap-[clamp(8px,0.9vw,16px)]">
          <p className="font-display text-[clamp(16px,1.25vw,24px)] font-semibold tracking-[-0.02em] text-[#3484f7]">
            Conheça nossos produtos
          </p>
          <h2
            id="produtos-titulo"
            className="font-display max-w-[1111px] text-[clamp(24px,2vw,38px)] font-bold tracking-[-0.02em] text-white"
          >
            Confira todo nosso catálogo de produtos, peças e acessórios Onity!
          </h2>
        </div>

        {/* Cards: coluna no mobile/tablet, linha no laptop+ */}
        <div className="flex w-full flex-col items-center gap-[clamp(32px,4vw,40px)] laptop:flex-row laptop:items-stretch laptop:justify-center laptop:gap-[clamp(24px,4vw,76px)]">
          {produtos.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} />
          ))}
        </div>

        <Link
          to="/produtos"
          className="font-display inline-flex h-[clamp(52px,3.5vw,67px)] items-center justify-center rounded-full bg-[#3484f7] px-[clamp(24px,1.3vw,25px)] text-[clamp(17px,1.3vw,25px)] font-medium text-white shadow-[5px_5px_4.87px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2a6fd6]"
        >
          Conheça todos os produtos
        </Link>
      </div>
    </section>
  )
}

export default Produtos
