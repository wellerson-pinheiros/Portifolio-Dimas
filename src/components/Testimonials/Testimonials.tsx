import pontoBotao from '../../assets/figma/feedback/ponto-botao.svg'
import glow from '../../assets/figma/feedback/glow.svg'
import indicador from '../../assets/figma/feedback/indicador.svg'
import TestimonialCard from './TestimonialCard'
import { testimonials } from './testimonialsData'

/**
 * Seção 2 — "O que nossos clientes dizem".
 * Desktop: três cards em linha, com o central em destaque.
 * Tablet e mobile: cards empilhados um embaixo do outro, centralizados.
 */
function Testimonials() {
  return (
    <section
      aria-labelledby="depoimentos-titulo"
      className="relative overflow-hidden bg-[#101127] px-[16px] py-[clamp(48px,6vw,120px)] text-center text-white"
    >
      {/* Brilho da lateral inferior esquerda (só laptop+) */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[255px] -left-[309px] hidden size-[430px] laptop:block">
        <img src={glow} alt="" className="absolute inset-[-69.77%] block max-w-none size-full" />
      </div>

      <div className="relative mx-auto flex max-w-[1340px] flex-col items-center gap-[clamp(24px,3vw,60px)]">
        {/* Cabeçalho */}
        <div className="flex flex-col items-center gap-[clamp(12px,1.5vw,24px)]">
          <span className="font-display inline-flex h-[clamp(48px,3.5vw,67px)] items-center gap-[10px] rounded-full border-2 border-solid border-[#3484f7] bg-black px-[clamp(20px,1.6vw,30px)] text-[clamp(16px,1.3vw,25px)] font-medium text-white shadow-[3px_3px_5px_rgba(0,0,0,0.25)]">
            <img src={pontoBotao} alt="" aria-hidden="true" className="size-[9px]" />
            Feedback
          </span>

          <h2
            id="depoimentos-titulo"
            className="font-display text-[clamp(26px,3vw,42px)] font-semibold tracking-[-0.02em] text-white"
          >
            O que nossos <span className="text-[#3484f7]">clientes</span> dizem
          </h2>

          <p className="font-display max-w-[647px] text-[clamp(16px,1.2vw,20px)] leading-relaxed text-white">
            Empresas que confiam na Onity e transformam segurança em eficiência todos os dias.
          </p>
        </div>

        {/* Cards: coluna no mobile/tablet, linha no laptop+ */}
        <div className="flex w-full flex-col items-center gap-6 laptop:flex-row laptop:items-center laptop:justify-center laptop:gap-[clamp(16px,1.6vw,30px)]">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        {/* Indicador decorativo do carrossel */}
        <img src={indicador} alt="" aria-hidden="true" className="h-[20px] w-[104px]" />
      </div>
    </section>
  )
}

export default Testimonials
