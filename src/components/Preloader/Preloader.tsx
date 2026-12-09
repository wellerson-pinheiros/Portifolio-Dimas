import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import logoDimas from '../../assets/images-convertidas-webp/logo-dimas.webp'
import { usePaginaCarregada } from './usePaginaCarregada'

interface PreloaderProps {
  /** Imagem da logo (PNG, WebP ou SVG). Deve ser a mesma do Header para o encaixe ficar perfeito. */
  logoSrc?: string
  logoAlt?: string
  /** Frase pequena embaixo da logo. Passe `null` para esconder. */
  frase?: string | null
  /** Seletor da logo do Header: é para lá que a logo voa no final. */
  seletorDestino?: string
  tempoMinimoMs?: number
  tempoMaximoMs?: number
}

/** Duração e curva da ida da logo até o Header. */
const DURACAO_VOO_MS = 950
const CURVA = 'cubic-bezier(0.76, 0, 0.24, 1)'

/**
 * Preloader da DIMAS.
 * 1. Cobre a tela com a logo no centro (entrada suave, "respiração" e barra de progresso).
 * 2. Espera a página carregar de verdade (load + fontes + pintura + tempo mínimo).
 * 3. A logo voa até a posição exata da logo do Header enquanto o fundo se dissolve, revelando a página.
 * Enquanto está ativo: rolagem travada e a logo do Header fica invisível (sem mudar o layout).
 */
function Preloader({
  logoSrc = logoDimas,
  logoAlt = 'DIMAS',
  frase = 'Fechaduras eletrônicas · Controle de acesso',
  seletorDestino = '[data-logo-header]',
  tempoMinimoMs = 1400,
  tempoMaximoMs = 10000,
}: PreloaderProps) {
  const pronta = usePaginaCarregada({ tempoMinimoMs, tempoMaximoMs })
  const [concluido, setConcluido] = useState(false)
  const raizRef = useRef<HTMLDivElement>(null)
  const fundoRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  // Ao montar: trava a rolagem e esconde a logo do Header (o CSS usa html[data-preloader]).
  useLayoutEffect(() => {
    const html = document.documentElement
    html.dataset.preloader = 'ativo'
    html.style.overflow = 'hidden'
    return () => {
      delete html.dataset.preloader
      html.style.overflow = ''
    }
  }, [])

  // Página pronta: anima a saída.
  useEffect(() => {
    const raiz = raizRef.current
    const fundo = fundoRef.current
    const logo = logoRef.current
    if (!pronta || !raiz || !fundo || !logo) return

    const html = document.documentElement
    const animacoes: Animation[] = []
    let cancelado = false

    // Daqui em diante o preloader não bloqueia cliques nem é lido por leitores de tela.
    raiz.setAttribute('aria-hidden', 'true')
    raiz.style.pointerEvents = 'none'
    // Para a "respiração" e esconde a barra/frase (classes group-data-[saindo]).
    raiz.dataset.saindo = ''

    const finalizar = () => {
      if (cancelado) return
      delete html.dataset.preloader // a logo do Header aparece exatamente onde a outra pousou
      html.style.overflow = ''
      setConcluido(true)
    }

    // Espera um quadro para a logo voltar ao tamanho normal antes de medir.
    const quadro = requestAnimationFrame(() => {
      const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const destino = document.querySelector<HTMLElement>(seletorDestino)?.getBoundingClientRect()
      const origem = logo.getBoundingClientRect()
      const destinoVisivel =
        !!destino && destino.width > 0 && destino.bottom > 0 && destino.top < window.innerHeight

      if (!reduzirMovimento && destinoVisivel && destino) {
        // FLIP: desloca e escala a logo (origem no canto superior esquerdo) até o retângulo do Header.
        const escala = destino.width / origem.width
        const dx = destino.left - origem.left
        const dy = destino.top - origem.top
        animacoes.push(
          logo.animate(
            [
              { transform: 'translate(0, 0) scale(1)' },
              { transform: `translate(${dx}px, ${dy}px) scale(${escala})` },
            ],
            { duration: DURACAO_VOO_MS, easing: CURVA, fill: 'forwards' },
          ),
        )
        animacoes.push(
          fundo.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: DURACAO_VOO_MS * 0.8,
            delay: DURACAO_VOO_MS * 0.2,
            easing: 'ease-in-out',
            fill: 'forwards',
          }),
        )
      } else {
        // Movimento reduzido ou Header fora da tela: só um fade discreto.
        const fade = { duration: reduzirMovimento ? 200 : 500, easing: 'ease-out', fill: 'forwards' as const }
        animacoes.push(logo.animate([{ opacity: 1 }, { opacity: 0 }], fade))
        animacoes.push(fundo.animate([{ opacity: 1 }, { opacity: 0 }], fade))
      }

      Promise.all(animacoes.map((animacao) => animacao.finished))
        .then(finalizar)
        .catch(finalizar)
    })

    return () => {
      cancelado = true
      cancelAnimationFrame(quadro)
      animacoes.forEach((animacao) => animacao.cancel())
    }
  }, [pronta, seletorDestino])

  if (concluido) return null

  return (
    <div ref={raizRef} role="status" aria-live="polite" className="group fixed inset-0 z-[100]">
      {/* Fundo: azul-marinho com brilho índigo suave e linhas finas */}
      <div ref={fundoRef} className="absolute inset-0 overflow-hidden bg-[#090a10]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#14163a_0%,#101127_45%,#090a10_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 size-[clamp(280px,30vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3484f7]/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.04] [background-image:repeating-linear-gradient(90deg,#fff_0_1px,transparent_1px_120px)]"
        />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(24px,2.2vw,40px)]">
        {/* Esta div é a que "voa" até o Header */}
        <div ref={logoRef} className="origin-top-left will-change-transform">
          <div className="animate-preloader-entrada motion-reduce:animate-none">
            <img
              src={logoSrc}
              alt={logoAlt}
              decoding="sync"
              className="block h-auto w-[clamp(180px,16vw,300px)] animate-preloader-logo motion-reduce:animate-none group-data-[saindo]:animate-none"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="flex flex-col items-center gap-[16px] transition-opacity duration-300 group-data-[saindo]:opacity-0"
        >
          <div className="relative h-[2px] w-[clamp(140px,10vw,200px)] overflow-hidden rounded-full bg-white/10">
            <div className="absolute inset-y-0 w-[40%] rounded-full bg-[linear-gradient(90deg,transparent,#3484f7,transparent)] animate-preloader-barra motion-reduce:left-0 motion-reduce:w-full motion-reduce:animate-none" />
          </div>
          {frase && (
            <p className="font-display text-[clamp(11px,0.7vw,13px)] font-medium uppercase tracking-[0.32em] text-[#d9d9d9]/60">
              {frase}
            </p>
          )}
        </div>
      </div>

      <span className="sr-only">Carregando o site da DIMAS</span>
    </div>
  )
}

export default Preloader
