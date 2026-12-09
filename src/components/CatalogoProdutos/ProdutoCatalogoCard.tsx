import setaAvancar from '../../assets/figma/catalogo/seta-avancar.png'
import type { ProdutoCatalogo } from './catalogoData'

interface ProdutoCatalogoCardProps {
  produto: ProdutoCatalogo
  onVerProduto: (produto: ProdutoCatalogo) => void
}

/**
 * Card do catálogo (Figma: Produtos › card N, 353 × 432).
 * As fotos têm tamanhos diferentes, então ficam inteiras (object-contain) sobre fundo branco,
 * dentro da moldura de 311 × 199 do Figma.
 */
function ProdutoCatalogoCard({ produto, onVerProduto }: ProdutoCatalogoCardProps) {
  const { nome, codigo, imagem } = produto

  return (
    <article className="flex h-full w-full flex-col gap-[18px] rounded-[30px] border-[3px] border-solid border-[#414141] px-[18px] pb-[21px] pt-[14px] text-left">
      <div className="relative aspect-[311/199] w-full overflow-hidden rounded-[20px] bg-white">
        {imagem ? (
          <img
            src={imagem}
            alt={nome}
            loading="lazy"
            className="absolute inset-0 size-full object-contain p-[12px]"
          />
        ) : (
          <span className="font-display absolute inset-0 grid place-items-center bg-[#414141] text-[14px] text-[#d9d9d9]/60">
            Imagem do produto
          </span>
        )}
      </div>

      <div className="font-display flex flex-1 flex-col">
        <h3 className="text-[20px] font-normal leading-[30px] text-white">{nome}</h3>
        <p className="text-[16px] leading-[30px] text-[#d9d9d9]">({codigo})</p>
      </div>

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => onVerProduto(produto)}
        className="font-display flex h-[60px] cursor-pointer w-full items-center justify-between rounded-[15px] border border-solid border-[#414141] bg-[#3484f7] pl-[18px] pr-[10px] text-[16px] font-medium text-white shadow-[5px_5px_4.87px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2a6fd6]"
      >
        <span>
          Ver produto<span className="sr-only">: {nome}</span>
        </span>
        <img src={setaAvancar} alt="" aria-hidden="true" className="size-[40px]" />
      </button>
    </article>
  )
}

export default ProdutoCatalogoCard
