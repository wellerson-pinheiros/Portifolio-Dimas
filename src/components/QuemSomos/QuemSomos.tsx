import tecnicoOnity from '../../assets/figma/quem-somos/tecnico-onity.png'

/**
 * Seção "Quem somos" (Figma: frame "Quem somos", 1920 × 1120).
 * Laptop+: texto à esquerda e foto ocupando a metade direita.
 * Tablet e mobile: em coluna, com a foto em cima e o texto embaixo.
 */
function QuemSomos() {
  return (
    <section
      id="quem-somos"
      aria-labelledby="quem-somos-titulo"
      className="relative flex flex-col overflow-hidden bg-[#d9d9d9] text-black laptop:min-h-[clamp(640px,58.3vw,1120px)] laptop:flex-row"
    >
      {/* Foto: em cima no mobile/tablet, metade direita no laptop+ */}
      <div className="relative aspect-[4/3] w-full laptop:absolute laptop:inset-y-0 laptop:left-[calc(50%+8px)] laptop:right-0 laptop:aspect-auto laptop:w-auto">
        <img
          src={tecnicoOnity}
          alt="Técnico da Dimas sorrindo enquanto configura uma fechadura Onity em um corredor de hotel"
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[0%_35%]"
        />
      </div>

      {/* Texto */}
      <div className="relative flex flex-col items-center gap-[clamp(20px,2vw,40px)] px-[clamp(20px,5.8vw,111px)] py-[clamp(40px,6.25vw,120px)] text-center laptop:w-1/2 laptop:items-start laptop:text-left">
        <h2
          id="quem-somos-titulo"
          className="font-display max-w-[742px] text-[clamp(26px,2.5vw,48px)] font-semibold leading-[1.05] tracking-[-0.02em] laptop:leading-[0.9]"
        >
          Somos a Jóse Dimas Suporte técnico e controle de acessos, somos apaixonados por tecnologia e soluções
          inteligentes de controle de acesso.
        </h2>

        <div className="font-display flex max-w-[707px] flex-col gap-[clamp(16px,2.6vw,50px)] text-[clamp(16px,1.25vw,24px)] font-normal leading-snug tracking-[-0.02em]">
          <p>
            Transformamos tecnologia em soluções reais e confiáveis. Especializados em controle de acesso e suporte
            técnico, oferecemos serviços que garantem segurança, eficiência e tranquilidade para nossos clientes. Aqui,
            cada projeto é tratado com atenção, dedicação e inovação, porque acreditamos que a tecnologia deve facilitar
            a vida das pessoas e otimizar processos.
          </p>
          <p>
            Nosso compromisso vai além da tecnologia: é com parceria, confiança e resultados de qualidade. Seja na
            manutenção, implantação ou suporte especializado, estamos sempre prontos para oferecer soluções que
            realmente façam a diferença.
          </p>
        </div>

        <a
          href="#contato"
          className="font-display inline-flex h-[clamp(56px,4.8vw,93px)] w-full max-w-[500px] items-center justify-center rounded-full bg-black px-[12px] text-[clamp(17px,1.46vw,28px)] font-semibold text-white shadow-[3.1px_3.1px_4.87px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#1f1f1f]"
        >
          Entre em contato com especialista
        </a>
      </div>
    </section>
  )
}

export default QuemSomos
