import estrela from '../../assets/figma/feedback/estrela.png'
import aspas from '../../assets/figma/feedback/aspas.png'
import pontoDestaque from '../../assets/figma/feedback/ponto-destaque.svg'
import { avatarImage, type Testimonial } from './testimonialsData'

interface TestimonialCardProps {
  testimonial: Testimonial
}

const STARS = 5

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, role, quote, avatar, featured } = testimonial

  return (
    <article
      className={`relative mx-auto flex w-full max-w-[498px] flex-col items-center overflow-hidden rounded-[30px] border-solid p-[clamp(20px,2.4vw,34px)] text-center laptop:mx-0 laptop:items-start laptop:text-left ${
        featured
          ? 'border-2 border-[#3484f7] laptop:w-[498px] laptop:min-h-[549px]'
          : 'border-[3px] border-[#414141] laptop:w-[380px] laptop:min-h-[480px]'
      }`}
    >
      {/* Avatar + nome */}
      <div className="flex flex-col items-center gap-4 laptop:flex-row laptop:gap-[19px]">
        <div className="relative size-[clamp(72px,7vw,100px)] shrink-0 overflow-hidden rounded-full">
          <img
            src={avatarImage}
            alt=""
            aria-hidden="true"
            className="absolute max-w-none"
            style={{
              width: `${avatar.width}%`,
              height: `${avatar.height}%`,
              left: `${avatar.left}%`,
              top: `${avatar.top}%`,
            }}
          />
        </div>

        <div>
          <p className="font-display text-[18px] font-normal text-white tablet:text-[20px] laptop:text-[22px]">
            {name}
          </p>
          <p
            className={`font-display text-[15px] text-[#3484f7] tablet:text-[16px] laptop:text-[18px] ${
              featured ? 'font-medium' : 'font-normal'
            }`}
          >
            {role}
          </p>
        </div>
      </div>

      {/* Estrelas */}
      <div role="img" aria-label={`${STARS} de ${STARS} estrelas`} className="mt-5 flex gap-[5px]">
        {Array.from({ length: STARS }, (_, index) => (
          <img key={index} src={estrela} alt="" aria-hidden="true" className="size-[clamp(20px,2vw,30px)]" />
        ))}
      </div>

      {/* Depoimento */}
      <blockquote className="font-display mt-5 text-[16px] leading-relaxed text-white tablet:text-[18px] laptop:text-[20px]">
        {quote.map((line, index) => (
          <p key={index} className="mb-0">
            {line}
          </p>
        ))}
      </blockquote>

      <img
        src={aspas}
        alt=""
        aria-hidden="true"
        className="mt-6 size-[clamp(28px,2.1vw,40px)] self-center laptop:self-start"
      />

      {featured && (
        <div className="font-display absolute left-1/2 top-[clamp(20px,3vw,47px)] inline-flex h-[45px] w-[150px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-full border border-solid border-white bg-[#000138] text-[15px] font-medium text-white shadow-[3px_3px_5px_rgba(0,0,0,0.25)] laptop:left-[calc(50%+146px)]">
          <img src={pontoDestaque} alt="" aria-hidden="true" className="size-[9px]" />
          Destaque
        </div>
      )}
    </article>
  )
}

export default TestimonialCard
