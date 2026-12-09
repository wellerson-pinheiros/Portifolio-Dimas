import Icone from './Icone'
import type { Servico } from './servicosData'

interface ServicoDetalhadoProps {
  servico: Servico
  /** Laptop+: foto à direita (true) ou à esquerda (false), alternando entre as seções. */
  imagemDireita: boolean
  /** Fundo alternado entre as seções. */
  fundoEscuro: boolean
  /** Degradê preto no topo, emendando com a base do hero (Figma: só na primeira seção). */
  degradeNoTopo?: boolean
}

const rotuloClass = 'font-display text-[clamp(13px,0.85vw,16px)] font-semibold uppercase tracking-[0.08em] text-[#3484f7]'
const paragrafoClass = 'font-display text-[clamp(16px,1.1vw,21px)] leading-[1.5] text-[#d9d9d9]'
const cardClass = 'rounded-[20px] border-[1.5px] border-solid border-[#3484f7]/40 bg-white/4 p-[clamp(18px,1.15vw,24px)]'

/**
 * Seção de um serviço (Figma: Página - Serviços › Seção - ...).
 * Mobile/tablet: foto em cima e conteúdo embaixo, com etapas, cards e benefícios em coluna.
 * Laptop+: foto e texto lado a lado, alternando o lado da foto.
 */
function ServicoDetalhado({ servico, imagemDireita, fundoEscuro, degradeNoTopo = false }: ServicoDetalhadoProps) {
  const tituloId = `${servico.id}-titulo`
  const colunasEtapas = servico.etapas?.length === 4 ? 'laptop:grid-cols-2' : 'laptop:grid-cols-3'

  return (
    <section
      id={servico.id}
      aria-labelledby={tituloId}
      className={`scroll-mt-[24px] px-[16px] py-[clamp(64px,7.3vw,140px)] text-white tablet:px-[40px] laptop:px-[clamp(40px,8.3vw,160px)] ${
        fundoEscuro ? 'bg-[#090a10]' : 'bg-[#101127]'
      } ${degradeNoTopo ? 'bg-[linear-gradient(185deg,#000_-2%,rgba(0,0,0,0)_94%)]' : ''}`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] flex-col gap-[clamp(32px,5vw,96px)] laptop:items-center ${
          imagemDireita ? 'laptop:flex-row-reverse' : 'laptop:flex-row'
        }`}
      >
        {/* Foto */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[clamp(20px,1.7vw,32px)] border-2 border-solid border-[#3484f7]/50 shadow-[0_0_40px_rgba(52,132,247,0.3)] laptop:aspect-[752/640] laptop:flex-1">
          <img src={servico.imagem} alt={servico.imagemAlt} loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,39,0)_55%,rgba(16,17,39,0.85)_100%)]"
          />
          <p className="font-display absolute bottom-[clamp(14px,1.7vw,32px)] left-[clamp(14px,1.7vw,32px)] right-[clamp(14px,1.7vw,32px)] flex w-fit items-center gap-[10px] rounded-[16px] border-[1.5px] border-solid border-[#3484f7]/60 bg-[#101127]/90 px-[clamp(14px,1vw,18px)] py-[clamp(10px,0.75vw,14px)] text-[clamp(14px,1vw,19px)] font-semibold">
            <Icone nome={servico.icone} className="size-[clamp(20px,1.25vw,24px)] shrink-0 text-[#3484f7]" />
            {servico.selo}
          </p>
        </div>

        {/* Conteúdo */}
        <div className="flex flex-col gap-[clamp(28px,2.1vw,40px)] laptop:flex-1">
          <header className="flex flex-col gap-[clamp(12px,0.95vw,18px)]">
            <p className="font-display flex items-center gap-[14px] text-[clamp(16px,1.05vw,20px)] font-semibold text-[#3484f7]">
              <span aria-hidden="true" className="h-[3px] w-[40px] bg-[#3484f7]" />
              {servico.eyebrow}
            </p>
            <h2
              id={tituloId}
              className="font-display text-[clamp(28px,2.5vw,48px)] font-bold leading-[1.15] tracking-[-0.02em]"
            >
              {servico.titulo}
            </h2>
          </header>

          <div className="flex flex-col gap-[14px]">
            <h3 className={rotuloClass}>O que fazemos</h3>
            <p className={paragrafoClass}>{servico.oQueFazemos}</p>
          </div>

          <div className="flex flex-col gap-[14px]">
            <h3 className={rotuloClass}>Como funciona na prática</h3>
            {servico.comoFunciona && <p className={paragrafoClass}>{servico.comoFunciona}</p>}

            {servico.etapas && (
              <ol className={`grid grid-cols-1 gap-[16px] ${colunasEtapas}`}>
                {servico.etapas.map((etapa, indice) => (
                  <li key={etapa} className={`flex items-start gap-[14px] laptop:flex-col ${cardClass}`}>
                    <span
                      aria-hidden="true"
                      className="font-display grid size-[40px] shrink-0 place-items-center rounded-full bg-[#3484f7] text-[18px] font-bold"
                    >
                      {indice + 1}
                    </span>
                    <span className="font-display self-center text-[clamp(15px,0.9vw,17px)] leading-[1.45] text-[#d9d9d9] laptop:self-auto">
                      {etapa}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {servico.tipos && (
              <ul className="grid grid-cols-1 gap-[16px] laptop:grid-cols-2">
                {servico.tipos.map((tipo) => (
                  <li key={tipo.titulo} className={`flex flex-col gap-[10px] ${cardClass}`}>
                    <h4 className="font-display text-[clamp(20px,1.25vw,24px)] font-semibold">{tipo.titulo}</h4>
                    <p className="font-display text-[clamp(15px,0.95vw,18px)] leading-[1.45] text-[#d9d9d9]">
                      {tipo.texto}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col gap-[14px]">
            <h3 className={rotuloClass}>Benefícios para o seu negócio</h3>
            <ul className="grid grid-cols-1 gap-x-[24px] gap-y-[16px] laptop:grid-cols-2">
              {servico.beneficios.map((beneficio) => (
                <li
                  key={beneficio}
                  className="font-display flex items-start gap-[14px] text-[clamp(16px,1vw,19px)] leading-[1.4]"
                >
                  <Icone nome="check" className="size-[26px] shrink-0 text-[#3484f7]" />
                  {beneficio}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicoDetalhado
