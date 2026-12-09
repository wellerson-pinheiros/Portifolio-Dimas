import { useEffect, useRef, useState } from 'react'
import setaCarrossel from '../../assets/figma/catalogo/seta-carrossel.png'

/**
 * Carrossel "Visualize nossos produtos" (Figma: Produtos › video).
 * O vídeo ativo fica na frente e os próximos aparecem empilhados atrás, à direita (só laptop+).
 * Setas azuis nas laterais trocam o vídeo.
 */

interface Video {
  id: number
  titulo: string
  /** Caminho do vídeo. Sem ele, o slide mostra um espaço reservado. */
  src?: string
  poster?: string
}

/** Vídeos de assets/videos, encontrados por um trecho do nome do arquivo. */
const arquivos = import.meta.glob<string>('../../assets/videos/*.mp4', { eager: true, import: 'default' })
const videoPorNome = (trecho: string) =>
  Object.entries(arquivos).find(([caminho]) => caminho.includes(trecho))?.[1]

const videos: Video[] = [
  { id: 1, titulo: 'Hóspede abrindo a porta do quarto com cartão', src: videoPorNome('Guest_unlocking_hotel_room_door') },
  { id: 2, titulo: 'Fechadura em uso na porta do hotel', src: videoPorNome('Guest_unlocking_hotel_door_') },
  { id: 3, titulo: 'Montagem e desmontagem da fechadura', src: videoPorNome('Disassembling_and_assembling') },
]

function CarrosselVideos() {
  const [ativo, setAtivo] = useState(0)
  const total = videos.length
  const refs = useRef(new Map<number, HTMLVideoElement>())

  // Toca (sem som) só o vídeo da frente; os que foram para trás ficam pausados.
  useEffect(() => {
    refs.current.forEach((el, id) => {
      if (id === videos[ativo].id) {
        el.muted = true
        el.play().catch(() => {})
      } else {
        el.pause()
      }
    })
  }, [ativo])

  const anterior = () => setAtivo((atual) => (atual - 1 + total) % total)
  const proximo = () => setAtivo((atual) => (atual + 1) % total)

  // Ordem de exibição: o ativo primeiro, depois os seguintes (que ficam atrás).
  const ordem = videos.map((_, offset) => videos[(ativo + offset) % total])

  return (
    <section aria-labelledby="videos-titulo" aria-roledescription="carrossel" className="px-[16px] text-white">
      <div className="mx-auto flex max-w-[1870px] flex-col gap-[clamp(24px,3.5vw,68px)]">
        <h2
          id="videos-titulo"
          className="font-display text-center text-[clamp(26px,2vw,38px)] font-bold tracking-[-0.02em] laptop:pl-[clamp(16px,6.6vw,126px)] laptop:text-left"
        >
          Visualize nossos produtos
        </h2>

        <div className="relative flex items-center gap-[clamp(8px,1vw,16px)]">
          <button
            type="button"
            aria-label="Vídeo anterior"
            onClick={anterior}
            className="z-10 shrink-0 cursor-pointer transition-transform hover:scale-105"
          >
            <img src={setaCarrossel} alt="" aria-hidden="true" className="size-[clamp(40px,4.7vw,90px)]" />
          </button>

          {/* Pilha de vídeos */}
          <div className="relative flex-1 laptop:pr-[clamp(40px,9vw,170px)]">
            {ordem.map((video, posicao) => {
              const naFrente = posicao === 0
              return (
                <div
                  key={video.id}
                  aria-hidden={!naFrente}
                  className={`aspect-[1266/712] w-full overflow-hidden rounded-[clamp(24px,3.1vw,60px)] bg-[#414141] transition-transform duration-500 motion-reduce:transition-none ${
                    naFrente
                      ? 'relative z-[3] shadow-[10px_5px_4px_20px_rgba(0,0,0,0.5)]'
                      : 'absolute inset-y-0 left-0 hidden w-full shadow-[10px_5px_4px_20px_rgba(0,0,0,0.5)] laptop:block'
                  }`}
                  style={
                    naFrente
                      ? undefined
                      : {
                          zIndex: 3 - posicao,
                          transform: `translateX(${posicao * 7}%) scale(${1 - posicao * 0.03})`,
                        }
                  }
                >
                  {video.src ? (
                    <video
                      ref={(el) => {
                        if (el) refs.current.set(video.id, el)
                        else refs.current.delete(video.id)
                      }}
                      src={video.src}
                      poster={video.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      // Sem controles e sempre mudo: não há como ligar o som.
                      onVolumeChange={(event) => {
                        event.currentTarget.muted = true
                      }}
                      className="size-full object-cover"
                    >
                    </video>
                  ) : (
                    <div className="font-display grid size-full place-items-center text-center text-[clamp(16px,1.3vw,24px)] text-[#d9d9d9]/70">
                      {naFrente ? `Vídeo: ${video.titulo}` : ''}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <button
            type="button"
            aria-label="Próximo vídeo"
            onClick={proximo}
            className="z-10 shrink-0 cursor-pointer transition-transform hover:scale-105"
          >
            <img src={setaCarrossel} alt="" aria-hidden="true" className="size-[clamp(40px,4.7vw,90px)] rotate-180" />
          </button>
        </div>

        <p aria-live="polite" className="sr-only">
          Vídeo {ativo + 1} de {total}: {videos[ativo].titulo}
        </p>
      </div>
    </section>
  )
}

export default CarrosselVideos
