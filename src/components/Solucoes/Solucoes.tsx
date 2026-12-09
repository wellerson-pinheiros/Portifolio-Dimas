import SolucaoCard from './SolucaoCard'
import { solucoes } from './solucoesData'

/**
 * Seção 4 — "Soluções Onity".
 * Laptop+: três cards em linha.
 * Tablet e mobile: cards em coluna, um embaixo do outro, centralizados.
 */
function Solucoes() {
  return (
    <section
      id="solucoes"
      aria-labelledby="solucoes-titulo"
      className="bg-[#101127] px-[16px] py-[clamp(48px,4vw,60px)] text-center text-white"
    >
      <div className="mx-auto flex max-w-[1610px] flex-col items-center gap-[clamp(24px,2.5vw,52px)]">
        <div className="flex flex-col items-center gap-[clamp(6px,0.4vw,8px)]">
          <p className="font-display text-[clamp(16px,1.25vw,24px)] font-semibold tracking-[-0.02em] text-[#3484f7]">
            Soluções Onity
          </p>
          <h2
            id="solucoes-titulo"
            className="font-display max-w-[1099px] text-[clamp(24px,2vw,38px)] font-bold tracking-[-0.02em] text-white"
          >
            Com suporte especializado para hotéis e negócios em todo o Brasil
          </h2>
        </div>

        {/* Cards: coluna no mobile/tablet, linha no laptop+ */}
        <div className="flex w-full flex-col items-center gap-[clamp(32px,4vw,40px)] laptop:flex-row laptop:items-stretch laptop:justify-center laptop:gap-[clamp(24px,3vw,60px)]">
          {solucoes.map((solucao) => (
            <SolucaoCard key={solucao.id} solucao={solucao} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Solucoes
