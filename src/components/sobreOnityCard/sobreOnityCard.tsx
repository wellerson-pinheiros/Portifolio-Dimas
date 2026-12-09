import equipamentos from '../../assets/figma/sobre/equipamentos.png'
import iconeAutorizada from '../../assets/figma/sobre/icone-autorizada.png'
import iconeEntrega from '../../assets/figma/sobre/icone-entrega.png'
import iconeInstalacao from '../../assets/figma/sobre/icone-instalacao.png'
import logoOnity from '../../assets/figma/logo-onity.png'

/**
 * Card "Sobre a Onity" (Figma: Frame 7, 1250 × 634).
 * - Painel azul à esquerda com a foto dos equipamentos (Frame 8, 576 × 635).
 * - Texto à direita, com três itens e ícones.
 * Laptop+: lado a lado. Tablet e mobile: painel em cima e texto embaixo, centralizado.
 */

const items = [
  {
    icon: iconeAutorizada,
    text: 'Autorizada Onity: Garantia de produtos originais e suporte oficial.',
  },
  {
    icon: iconeEntrega,
    text: 'Pronta Entrega: Amplo estoque de peças e periféricos para reposição imediata.',
  },
  {
    icon: iconeInstalacao,
    text: 'Instalação Ágil: Implementação rápida com o mínimo de interferência na operação.',
  },
]

function SobreOnityCard() {
  return (
    <article
      aria-labelledby="sobre-onity-titulo"
      className="relative mx-auto flex w-full max-w-[1250px] flex-col overflow-hidden rounded-[clamp(24px,4.8vw,60px)] bg-white laptop:flex-row laptop:min-h-[634px]"
    >
      {/* Painel azul com os equipamentos (Frame 8) */}
      <div className="relative aspect-[576/635] w-full bg-[#3484f7] laptop:aspect-auto laptop:w-[46.08%] laptop:shrink-0 laptop:self-stretch">
        <img
          src={equipamentos}
          alt="Equipamentos Onity: fechadura eletrônica, cartões de acesso, leitor RFID e teclado de controle"
          className="absolute left-1/2 top-[3.3%] h-[94.6%] w-[99.1%] -translate-x-1/2 object-cover"
        />
      </div>

      {/* Texto */}
      <div className="relative flex flex-1 flex-col items-center gap-[clamp(12px,1.5vw,20px)] px-[clamp(24px,4.5vw,57px)] py-[clamp(32px,4.8vw,60px)] text-center text-black laptop:items-start laptop:gap-0 laptop:px-[57px] laptop:pt-[60px] laptop:text-left">
        {/* O PNG traz o texto "Distribuidor Autorizado" embutido; o recorte mostra só a marca (igual ao Figma). */}
        <div className="relative aspect-[577/117] w-[clamp(120px,16.7vw,209px)] overflow-hidden opacity-80 laptop:absolute laptop:right-[49px] laptop:top-[39px] laptop:w-[209px]">
          <img
            src={logoOnity}
            alt="Onity"
            className="absolute left-[-0.04%] top-[-41.03%] h-[141.03%] w-[100.09%] max-w-none"
          />
        </div>

        <p className="font-display text-[clamp(16px,1.9vw,24px)] font-semibold text-[#3484f7]">
          Sobre a Onity
        </p>

        <h2
          id="sobre-onity-titulo"
          className="font-display text-[clamp(18px,1.9vw,24px)] font-bold leading-snug tracking-[-0.02em] laptop:mt-[12px] laptop:max-w-[502px]"
        >
          Dimas &amp; Onity: Tradição e Tecnologia em Segurança Hoteleira!
        </h2>

        <p className="font-display text-[clamp(15px,1.7vw,22px)] font-normal leading-[1.45] tracking-[-0.02em] laptop:mt-[30px] laptop:max-w-[502px]">
          A Onity oferece suporte aos segmentos de hotelaria, self-storage, comércio, educação e militar
          com um espectro completo de soluções de fechaduras eletrônicas, controle de acesso e chaves
          móveis. Desde 1986, a Onity é líder global em soluções de acesso eletrônico, atendendo clientes
          em mais de 125 países ao redor do mundo.
        </p>

        <ul className="font-display mt-[clamp(12px,1.5vw,24px)] flex w-full flex-col gap-[clamp(12px,1.4vw,20px)] laptop:mt-[clamp(24px,4vw,60px)]">
          {items.map((item) => (
            <li key={item.text} className="flex items-start justify-center gap-[14px] text-left laptop:justify-start">
              <img src={item.icon} alt="" aria-hidden="true" className="mt-[2px] size-[clamp(20px,2.2vw,28px)] shrink-0 object-contain" />
              <span className="text-[clamp(14px,1.5vw,21px)] font-light leading-snug tracking-[-0.02em]">
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default SobreOnityCard
