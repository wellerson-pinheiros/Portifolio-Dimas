import type { Solucao } from './solucoesData'

interface SolucaoCardProps {
  solucao: Solucao
}

/**
 * Card de solução (Figma: Section 4 › Cards › Card N, ~397 × 465).
 * Foto no topo com moldura escura, título, lista de serviços e ícones no canto inferior direito.
 */
function SolucaoCard({ solucao }: SolucaoCardProps) {
  const { title, image, imageAlt, crop, items, icons } = solucao

  return (
    <article className="flex w-full max-w-[397px] flex-col overflow-hidden rounded-[15px] bg-white text-left text-black shadow-[10px_10px_4px_rgba(52,132,247,0.5)] laptop:min-h-[465px]">
      {/* Foto com o mesmo recorte do Figma */}
      <div className="relative aspect-[397/259] w-full overflow-hidden rounded-t-[15px] border-[3px] border-solid border-[#101127]">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="absolute max-w-none"
          style={{
            width: `${crop.width}%`,
            height: `${crop.height}%`,
            left: `${crop.left}%`,
            top: `${crop.top}%`,
          }}
        />
      </div>

      <div className="flex flex-1 flex-col px-[clamp(16px,1.1vw,20px)] pb-[14px] pt-[clamp(16px,1.1vw,21px)]">
        <h3 className="font-display text-[clamp(22px,1.35vw,26px)] font-medium tracking-[-0.02em]">{title}</h3>

        <ul className="font-display mt-[clamp(10px,0.8vw,14px)] flex flex-col gap-[5px] text-[16px] font-light tracking-[-0.02em]">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div aria-hidden="true" className="mt-auto flex items-center justify-end pt-[16px]">
          {icons.map((icon, index) => (
            <img
              key={icon.src}
              src={icon.src}
              alt=""
              width={icon.width}
              height={icon.height}
              className={index > 0 ? '-ml-[3px]' : undefined}
            />
          ))}
        </div>
      </div>
    </article>
  )
}

export default SolucaoCard
