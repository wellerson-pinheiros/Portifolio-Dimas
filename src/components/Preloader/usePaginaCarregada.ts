import { useEffect, useState } from 'react'

interface Opcoes {
  /** Tempo mínimo na tela, para a animação não "piscar" em redes rápidas. */
  tempoMinimoMs: number
  /** Segurança: se algum arquivo travar, libera mesmo assim depois desse tempo. */
  tempoMaximoMs: number
}

/**
 * Fica `true` quando a página realmente terminou de carregar:
 * evento "load" (imagens, scripts), fontes prontas, dois quadros pintados e o tempo mínimo cumprido.
 */
export function usePaginaCarregada({ tempoMinimoMs, tempoMaximoMs }: Opcoes) {
  const [pronta, setPronta] = useState(false)

  useEffect(() => {
    let cancelado = false
    const timers: number[] = []
    let aoCarregar: (() => void) | undefined

    const carregamento = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') return resolve()
      aoCarregar = () => resolve()
      window.addEventListener('load', aoCarregar, { once: true })
    })
    const fontes = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()
    const pintura = new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    )
    const minimo = new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, tempoMinimoMs)))
    const maximo = new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, tempoMaximoMs)))

    Promise.race([Promise.all([carregamento, fontes, pintura, minimo]), maximo]).then(() => {
      if (!cancelado) setPronta(true)
    })

    return () => {
      cancelado = true
      timers.forEach((id) => window.clearTimeout(id))
      if (aoCarregar) window.removeEventListener('load', aoCarregar)
    }
  }, [tempoMinimoMs, tempoMaximoMs])

  return pronta
}
