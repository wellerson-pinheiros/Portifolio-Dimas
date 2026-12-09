import { Link } from 'react-router-dom'
import Icone from './Icone'
import BotaoWhatsapp from './BotaoWhatsapp'
import { LINK_FORMULARIO } from './contato'
import type { NomeIcone } from './Icone'

const formas: { icone: NomeIcone; titulo: string; texto: string }[] = [
  {
    icone: 'pin',
    titulo: 'Presencial',
    texto: 'Implantações, instalações e manutenções no local, com equipe técnica em qualquer estado do país.',
  },
  {
    icone: 'headset',
    titulo: 'Remoto',
    texto: 'Diagnósticos, ajustes e configurações à distância, resolvidos em minutos e sem esperar deslocamento.',
  },
]

/**
 * Fechamento da página de Serviços (Figma: Seção - Cobertura nacional e CTA).
 * Cards Presencial/Remoto e botões em coluna no mobile/tablet; lado a lado no laptop+.
 */
function CoberturaNacional() {
  return (
    <section
      aria-labelledby="cobertura-titulo"
      className="bg-[#090a10] px-[16px] py-[clamp(64px,7.3vw,140px)] text-white tablet:px-[40px] laptop:px-[clamp(40px,8.3vw,160px)]"
    >
      <div className="relative mx-auto flex max-w-[1600px] flex-col items-center gap-[clamp(36px,2.9vw,56px)] overflow-hidden rounded-[clamp(24px,2.1vw,40px)] border-2 border-solid border-[#3484f7] bg-[linear-gradient(135deg,#000138_0%,#101127_100%)] px-[clamp(20px,5vw,96px)] py-[clamp(48px,4.6vw,88px)] shadow-[0_0_48px_rgba(52,132,247,0.45)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[30%] left-1/2 h-[70%] w-[70%] -translate-x-1/2 rounded-full bg-[#3484f7]/25 blur-[120px]"
        />

        <header className="relative flex flex-col items-center gap-[clamp(16px,1.25vw,24px)] text-center">
          <span className="grid size-[clamp(68px,4.6vw,88px)] place-items-center rounded-full bg-[#3484f7]">
            <Icone nome="pin" className="size-[50%] text-white" />
          </span>
          <p className="font-display rounded-full border-[1.5px] border-solid border-[#3484f7] bg-[#3484f7]/15 px-[20px] py-[10px] text-[clamp(14px,0.95vw,18px)] font-semibold">
            Atendimento Nacional Presencial e Remoto
          </p>
          <h2
            id="cobertura-titulo"
            className="font-display max-w-[1100px] text-[clamp(28px,2.7vw,52px)] font-bold leading-[1.15] tracking-[-0.02em]"
          >
            Onde o seu projeto estiver, a DIMAS chega até você
          </h2>
          <p className="font-display max-w-[960px] text-[clamp(16px,1.15vw,22px)] leading-[1.5] text-[#d9d9d9]">
            Atendemos projetos e chamados técnicos em todo o território brasileiro, unindo a presença física para grandes
            implantações e manutenções à agilidade do suporte remoto para o dia a dia.
          </p>
        </header>

        {/* Formas de atendimento: coluna no mobile/tablet, lado a lado no laptop+ */}
        <ul className="relative grid w-full grid-cols-1 gap-[clamp(16px,1.7vw,32px)] laptop:grid-cols-2">
          {formas.map((forma) => (
            <li
              key={forma.titulo}
              className="flex items-start gap-[clamp(16px,1.25vw,24px)] rounded-[24px] border border-solid border-white/15 bg-white/5 p-[clamp(20px,1.7vw,32px)]"
            >
              <span className="grid shrink-0 place-items-center rounded-[16px] bg-[#3484f7]/18 p-[clamp(12px,0.85vw,16px)]">
                <Icone nome={forma.icone} className="size-[clamp(26px,1.7vw,32px)] text-[#3484f7]" />
              </span>
              <div className="flex flex-col gap-[8px]">
                <h3 className="font-display text-[clamp(21px,1.35vw,26px)] font-semibold">{forma.titulo}</h3>
                <p className="font-display text-[clamp(15px,1vw,19px)] leading-[1.45] text-[#d9d9d9]">{forma.texto}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="relative flex w-full flex-col items-center gap-[20px]">
          <div className="flex w-full flex-col gap-[16px] tablet:w-auto tablet:flex-row tablet:gap-[20px]">
            <Link
              to={LINK_FORMULARIO}
              className="font-display inline-flex items-center justify-center gap-[12px] rounded-full bg-[#3484f7] px-[clamp(24px,2.1vw,40px)] py-[clamp(14px,1.15vw,22px)] text-[clamp(16px,1.15vw,22px)] font-semibold shadow-[0_8px_28px_rgba(52,132,247,0.5)] transition-colors hover:bg-[#2a6fd6]"
            >
              Solicitar orçamento de instalação
              <Icone nome="seta" className="size-[24px] shrink-0" />
            </Link>
            <BotaoWhatsapp className="bg-white text-[#101127] hover:bg-[#d9d9d9]">Acionar suporte via WhatsApp</BotaoWhatsapp>
          </div>
          <Link
            to={LINK_FORMULARIO}
            className="font-display text-center text-[clamp(15px,0.95vw,18px)] text-[#d9d9d9] underline transition-colors hover:text-white"
          >
            Prefere escrever? Preencha o formulário de contato e retornamos rapidamente.
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CoberturaNacional
