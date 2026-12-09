import { useEffect, useRef } from 'react'
import logoOnity from '../../assets/figma/logo-onity.png'
import type { ProdutoCatalogo } from './catalogoData'
import { useNavigate } from 'react-router-dom'

interface ModalProdutoProps {
  /** Produto aberto. `null` fecha o modal. */
  produto: ProdutoCatalogo | null
  onFechar: () => void
}

const downloads = [
  { chave: 'fichaTecnica', label: 'Ficha Técnica (PDF)' },
  { chave: 'manual', label: 'Manual de Instalação (PDF)' },
  { chave: 'desenhoTecnico', label: 'Desenho Técnico (CAD)' },
] as const

/**
 * Modal de detalhe do produto (Figma: "Modal aberto").
 * Usa o <dialog> nativo: Esc fecha, o foco fica preso no modal e o fundo da página fica desfocado.
 * A foto é a mesma do card que foi clicado.
 */
function ModalProduto({ produto, onFechar }: ModalProdutoProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const navegar = useNavigate()

  // Abre/fecha o <dialog> conforme o produto selecionado e trava a rolagem da página enquanto estiver aberto.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (produto && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!produto && dialog.open) {
      dialog.close()
    }
  }, [produto])

  // Sempre que o dialog fechar (Esc, botão X ou clique fora), avisa o pai e libera a rolagem.
  const aoFechar = () => {
    document.documentElement.style.overflow = ''
    onFechar()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-produto-titulo"
      onClose={aoFechar}
      onClick={(event) => {
        // Clique no fundo escuro (fora do painel) fecha o modal.
        if (event.target === event.currentTarget) dialogRef.current?.close()
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-[1040px] overflow-y-auto rounded-[clamp(20px,1.6vw,32px)] border-2 border-solid border-[#3484f7] bg-[#101127] p-0 text-white shadow-[0_0_28px_rgba(52,132,247,0.6)] backdrop:bg-[#101127]/60 backdrop:backdrop-blur-[6px]"
    >
      {produto && (
        <div className="relative flex flex-col gap-[clamp(16px,1.5vw,28px)] px-[clamp(16px,2.5vw,48px)] pb-[clamp(20px,2vw,36px)] pt-[clamp(20px,1.8vw,32px)]">
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-[clamp(10px,1.4vw,24px)] top-[clamp(10px,1.2vw,20px)] grid size-[clamp(36px,2.2vw,44px)] cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#3484f7]"
          >
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" className="size-[60%]">
              <path d="M6 6L26 26M26 6L6 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </button>

          {/* Nome e código */}
          <header className="flex flex-col items-center gap-[4px] px-[clamp(36px,3vw,56px)] text-center">
            <h2
              id="modal-produto-titulo"
              className="font-display text-[clamp(20px,1.7vw,32px)] font-semibold leading-[1.15] tracking-[-0.02em]"
            >
              {produto.nome}
            </h2>
            <p className="font-display text-[clamp(14px,0.95vw,18px)] text-[#d9d9d9]/70">({produto.codigo})</p>
          </header>

          <div className="flex flex-col gap-[clamp(16px,2vw,36px)] tablet:flex-row tablet:items-start">
            {/* Foto: a mesma do card */}
            <div className="relative mx-auto aspect-square w-full max-w-[400px] overflow-hidden rounded-[clamp(14px,1vw,20px)] bg-[#eef0f5] tablet:w-[44%] tablet:shrink-0">
              {produto.imagem ? (
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="absolute inset-0 size-full object-contain p-[clamp(16px,2vw,36px)]"
                />
              ) : (
                <span className="font-display absolute inset-0 grid place-items-center text-[16px] text-[#414141]">
                  Imagem do produto
                </span>
              )}

              {produto.emEstoque && (
                <span className="font-display absolute left-[12px] top-[12px] rounded-full bg-[#3484f7] px-[12px] py-[4px] text-[clamp(11px,0.7vw,14px)] font-semibold uppercase text-white">
                  Em estoque
                </span>
              )}
            </div>

            {/* Informações */}
            <div className="flex flex-1 flex-col gap-[clamp(18px,1.6vw,28px)] tablet:pt-[clamp(4px,0.8vw,12px)]">
              <section className="flex flex-col gap-[clamp(8px,0.7vw,14px)]">
                <h3 className="font-display text-[clamp(17px,1.15vw,22px)] font-semibold tracking-[-0.02em]">
                  Principais Características
                </h3>
                {produto.caracteristicas?.length ? (
                  <ul className="font-display flex list-disc flex-col gap-[clamp(6px,0.5vw,10px)] pl-[1.2em] text-[clamp(15px,0.95vw,18px)] marker:text-white">
                    {produto.caracteristicas.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-display text-[clamp(15px,0.9vw,17px)] leading-[1.5] text-[#d9d9d9]">
                    Fale com a nossa equipe para receber as especificações técnicas deste item.
                  </p>
                )}
              </section>

              <section className="flex flex-col gap-[clamp(8px,0.7vw,14px)]">
                <h3 className="font-display text-[clamp(17px,1.15vw,22px)] font-semibold tracking-[-0.02em]">
                  Downloads
                </h3>
                <ul className="flex flex-col items-start gap-[clamp(8px,0.6vw,12px)]">
                  {downloads.map(({ chave, label }) => {
                    const arquivo = produto.downloads?.[chave]
                    return (
                      <li key={chave}>
                        {/* Sem arquivo cadastrado, o botão leva ao formulário para solicitar o material. */}
                        <a
                          href={arquivo ?? '/#contato'}
                          {...(arquivo
                            ? { download: true }
                            : {
                                onClick: (event) => {
                                  event.preventDefault()
                                  dialogRef.current?.close()
                                  navegar('/#contato')
                                },
                              })}
                          className="font-display inline-flex items-center rounded-[10px] bg-[#3484f7] px-[clamp(14px,1vw,18px)] py-[clamp(7px,0.5vw,10px)] text-[clamp(14px,0.9vw,17px)] text-white shadow-[3px_3px_5px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2a6fd6]"
                        >
                          {label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </section>

              {/* Selo Onity */}
              <div className="grid -mt-[clamp(8px,1.5vw,28px)] size-[clamp(64px,4.6vw,88px)] place-items-center self-end rounded-full bg-white">
                <div className="relative aspect-[577/117] w-[78%] overflow-hidden">
                  <img
                    src={logoOnity}
                    alt="Onity"
                    className="absolute left-[-0.04%] top-[-41.03%] h-[141.03%] w-[100.09%] max-w-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ModalProduto
