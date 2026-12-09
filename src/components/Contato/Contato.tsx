import type { FormEvent } from 'react'
import checkBox from '../../assets/figma/contato/check-box.png'
import setaSelect from '../../assets/figma/contato/seta-select.svg'

/**
 * Seção de contato (Figma: "Frame 20", 1920 × 1044).
 * Laptop+: chamada à esquerda e formulário à direita.
 * Tablet e mobile: em coluna, com a chamada em cima e o formulário embaixo.
 */

const beneficios = [
  'Furação técnica limpa em portas novas',
  'Controle de acesso integrado a elevadores',
  'Atendimento presencial em todo o Brasil',
  'Suporte remoto ágil',
]

const tiposDeDemanda = [
  'Instalação de fechaduras',
  'Integração com elevadores',
  'Manutenção',
  'Suporte remoto',
  'Outro',
]

const fieldClass =
  'font-display h-[clamp(52px,4.6vw,88px)] w-full rounded-[14px] border-0 bg-[#d9d9d9] px-[20px] text-[clamp(16px,1.1vw,20px)] text-black outline-none focus-visible:ring-4 focus-visible:ring-[#3484f7]'

const labelClass = 'font-display text-[clamp(17px,1.6vw,31px)] font-bold tracking-[-0.03em] text-white'

function Contato() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Ainda não há back-end ou serviço de envio configurado.
    event.preventDefault()
  }

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="bg-[#414141] px-[16px] py-[clamp(48px,3.8vw,73px)] text-white"
    >
      <div className="mx-auto flex max-w-[1640px] flex-col items-center gap-[clamp(40px,4.7vw,90px)] laptop:flex-row laptop:items-center laptop:justify-between laptop:px-[clamp(24px,4vw,77px)]">
        {/* Chamada */}
        <div className="flex max-w-[832px] flex-col items-center gap-[clamp(20px,2.4vw,46px)] text-center laptop:items-start laptop:text-left">
          <h2
            id="contato-titulo"
            className="font-display text-[clamp(28px,3.1vw,60px)] font-bold leading-[1.17] tracking-[-0.03em]"
          >
            Precisa instalar ou integrar sistemas Onity no seu empreendimento?
          </h2>

          <p className="font-display text-[clamp(17px,1.6vw,31px)] font-bold leading-[1.5] tracking-[-0.03em]">
            Fale diretamente com a equipe técnica do Dimas e receba uma avaliação para suas portas e elevadores.
          </p>

          <ul className="font-display flex flex-col gap-[clamp(10px,0.9vw,16px)] text-left text-[clamp(17px,1.6vw,31px)] font-bold tracking-[-0.03em]">
            {beneficios.map((beneficio) => (
              <li key={beneficio} className="flex items-center gap-[clamp(10px,0.9vw,18px)]">
                <img src={checkBox} alt="" aria-hidden="true" className="size-[1.4em] shrink-0 object-contain" />
                {beneficio}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulário */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[717px] shrink-0 flex-col gap-[clamp(12px,1vw,20px)] rounded-[26px] border border-solid border-white px-[clamp(20px,4vw,77px)] py-[clamp(24px,2vw,40px)] laptop:w-[clamp(440px,37.3vw,717px)]"
        >
          <label className="flex flex-col gap-[clamp(8px,0.6vw,12px)]">
            <span className={labelClass}>Nome</span>
            <input type="text" name="nome" autoComplete="name" required className={fieldClass} />
          </label>

          <label className="flex flex-col gap-[clamp(8px,0.6vw,12px)]">
            <span className={labelClass}>Empresa / Condomínio / Hotel</span>
            <input type="text" name="empresa" autoComplete="organization" required className={fieldClass} />
          </label>

          <label className="flex flex-col gap-[clamp(8px,0.6vw,12px)]">
            <span className={labelClass}>Cidade / UF</span>
            <input type="text" name="cidade" autoComplete="address-level2" required className={fieldClass} />
          </label>

          <label className="flex flex-col gap-[clamp(8px,0.6vw,12px)]">
            <span className={`${labelClass} laptop:pl-[30px]`}>Tipo de demanda</span>
            <span className="relative block">
              <select name="demanda" required defaultValue="" className={`${fieldClass} cursor-pointer appearance-none pr-[56px]`}>
                <option value="" disabled>
                  Selecione
                </option>
                {tiposDeDemanda.map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
              <img
                src={setaSelect}
                alt=""
                aria-hidden="true"
                width={18}
                height={14}
                className="pointer-events-none absolute right-[30px] top-1/2 -translate-y-1/2 rotate-180"
              />
            </span>
          </label>

          <button
            type="submit"
            className="font-display mt-[clamp(8px,0.8vw,16px)] h-[clamp(56px,4.6vw,88px)] w-full cursor-pointer rounded-[36px] bg-[#090a10] px-[16px] text-[clamp(17px,1.6vw,31px)] font-bold tracking-[-0.03em] text-white transition-colors hover:bg-black"
          >
            Solicitar atendimento técnico
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contato
