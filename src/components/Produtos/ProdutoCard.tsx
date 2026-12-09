import check from '../../assets/figma/produtos/check.png'
import type { Produto } from './produtosData'

interface ProdutoCardProps {
  produto: Produto
}

/**
 * Card de produto (Figma: Section 3 › Cards › Card N, 454 × 470).
 * Fundo branco, borda azul de 10px, cantos de 30px e sombra deslocada.
 */
function ProdutoCard({ produto }: ProdutoCardProps) {
  const { icon, title, items } = produto

  return (
    <article className="flex w-full max-w-[455px] flex-col items-center rounded-[30px] border-[10px] border-solid border-[#3484f7] bg-white px-[clamp(20px,2.3vw,34px)] pb-[clamp(28px,2.5vw,40px)] pt-[14px] text-black shadow-[10px_10px_4px_rgba(0,0,0,0.4)] laptop:min-h-[470px]">
      <img src={icon} alt="" aria-hidden="true" className="size-[clamp(72px,5.2vw,100px)] object-contain" />

      <h3 className="font-display mt-[clamp(10px,0.9vw,16px)] text-center text-[clamp(22px,1.46vw,28px)] font-semibold tracking-[-0.02em]">
        {title[0]}
        <br />
        {title[1]}
      </h3>

      <ul className="font-display mt-[clamp(12px,0.75vw,14px)] flex w-full flex-col gap-[10px]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-[5px] text-left text-[clamp(16px,1.1vw,21px)]">
            <img src={check} alt="" aria-hidden="true" className="h-[1.3em] w-[19px] shrink-0 object-contain" />
            <span className="font-light tracking-[-0.02em]">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default ProdutoCard
