import { useId, useState } from 'react'
import { faqItems } from './faqData'

/**
 * Seção FAQ (Figma: "Wireframe - FAQ").
 * Sanfona com uma pergunta aberta por vez; a primeira já começa aberta.
 */
function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null)
  const baseId = useId()

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="bg-white px-[16px] py-[clamp(56px,6.25vw,120px)] text-black"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[clamp(32px,3.3vw,64px)]">
        {/* Cabeçalho */}
        <div className="flex flex-col items-center gap-[16px] text-center">
          <span className="font-display inline-flex items-center rounded-full border-2 border-solid border-[#3484f7] px-[clamp(20px,1.5vw,28px)] py-[clamp(8px,0.6vw,12px)] text-[clamp(15px,1.15vw,22px)] font-medium text-[#3484f7]">
            Dúvidas frequentes
          </span>
          <h2
            id="faq-titulo"
            className="font-display text-[clamp(28px,2.5vw,48px)] font-bold tracking-[-0.02em]"
          >
            Perguntas frequentes
          </h2>
          <p className="font-display max-w-[900px] text-[clamp(16px,1.25vw,24px)] text-[#414141]">
            Tire suas dúvidas sobre instalação, manutenção e suporte das fechaduras Onity.
          </p>
        </div>

        {/* Perguntas */}
        <ul className="flex w-full flex-col gap-[clamp(12px,1vw,20px)]">
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            const buttonId = `${baseId}-${item.id}-pergunta`
            const panelId = `${baseId}-${item.id}-resposta`

            return (
              <li
                key={item.id}
                className={`rounded-[20px] border-2 border-solid bg-[#d9d9d9] transition-colors ${
                  isOpen ? 'border-[#3484f7]' : 'border-transparent'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="font-display flex w-full cursor-pointer items-center gap-[24px] rounded-[20px] px-[clamp(20px,2.1vw,40px)] py-[clamp(20px,1.7vw,32px)] text-left text-[clamp(17px,1.35vw,26px)] font-semibold tracking-[-0.02em] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#3484f7]"
                  >
                    <span className="flex-1">{item.question}</span>
                    <svg
                      aria-hidden="true"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      className="size-[clamp(24px,1.7vw,32px)] shrink-0 text-[#414141]"
                    >
                      <path d="M6 16H26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      <path
                        d="M16 6V26"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className={`origin-center transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? 'scale-y-0' : 'scale-y-100'
                        }`}
                      />
                    </svg>
                  </button>
                </h3>

                {/* Resposta */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-[clamp(20px,2.1vw,40px)] pb-[clamp(20px,1.7vw,32px)]"
                >
                  <p className="font-display max-w-[1000px] text-[clamp(15px,1.15vw,22px)] font-light leading-[1.45] tracking-[-0.02em]">
                    {item.answer}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Chamada final */}
        <div className="flex w-full flex-col items-center gap-[24px] rounded-[24px] bg-[#d9d9d9]/50 px-[clamp(20px,2.5vw,48px)] py-[clamp(28px,2.1vw,40px)] text-center tablet:flex-row tablet:justify-between tablet:text-left">
          <div className="flex flex-col gap-[8px]">
            <p className="font-display text-[clamp(22px,1.7vw,32px)] font-semibold tracking-[-0.02em]">
              Ainda tem dúvidas?
            </p>
            <p className="font-display text-[clamp(16px,1.15vw,22px)] text-[#414141]">
              Fale com um especialista da equipe Dimas.
            </p>
          </div>
          <a
            href="#contato"
            className="font-display inline-flex h-[clamp(52px,3.6vw,68px)] shrink-0 items-center justify-center rounded-full bg-[#3484f7] px-[clamp(28px,2.1vw,40px)] text-[clamp(17px,1.25vw,24px)] font-semibold text-white shadow-[3px_3px_5px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2a6fd6]"
          >
            Entre em contato
          </a>
        </div>
      </div>
    </section>
  )
}

export default Faq
