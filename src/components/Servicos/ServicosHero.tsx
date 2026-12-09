import { Link } from 'react-router-dom'
import Header from '../Header'
import Icone from './Icone'
import BotaoWhatsapp from './BotaoWhatsapp'
import { LINK_FORMULARIO } from './contato'
import { servicos } from './servicosData'
import fotoHero from '../../assets/images-convertidas-webp/servicos/hero-servicos.webp'

/**
 * Topo da página de Serviços (Figma: Página - Serviços › Hero).
 * Mobile/tablet: tudo em coluna, com a foto mais escurecida.
 * Laptop+: degradê do Figma, preto 87% à esquerda (atrás do texto) até transparente à direita, levemente inclinado.
 * Todos os tamanhos: um segundo degradê, de transparente até preto na base do hero.
 */
function ServicosHero() {
  return (
    <section aria-labelledby="servicos-titulo" className="relative overflow-hidden bg-[#101127] text-white">
      <Header />

      <img
        src={fotoHero}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#101127]/90 laptop:bg-transparent laptop:bg-[linear-gradient(260.5deg,rgba(0,0,0,0)_31%,rgba(0,0,0,0.87)_80%)]"
      />
      {/* Escurece de cima para baixo até o preto, emendando com o topo da seção seguinte. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_13.5%,#000_92.6%)]"
      />

      <div className="relative mx-auto flex max-w-[1920px] flex-col gap-[clamp(24px,1.7vw,32px)] px-[16px] pb-[clamp(56px,7.3vw,140px)] pt-[calc(clamp(72px,7.3vw,100px)+clamp(48px,6.2vw,120px))] tablet:px-[40px] laptop:px-[clamp(40px,8.3vw,160px)]">
        <p className="font-display inline-flex w-fit items-center gap-[10px] rounded-full border-[1.5px] border-solid border-[#3484f7] bg-[#3484f7]/15 px-[clamp(14px,1.1vw,20px)] py-[clamp(8px,0.6vw,12px)] text-[clamp(14px,1.05vw,20px)] font-semibold">
          <Icone nome="pin" className="size-[clamp(18px,1.25vw,24px)] shrink-0 text-[#3484f7]" />
          Atendimento Nacional Presencial e Remoto
        </p>

        <h1
          id="servicos-titulo"
          className="font-display max-w-[1000px] text-[clamp(34px,3.55vw,68px)] font-bold leading-[1.1] tracking-[-0.02em]"
        >
          Soluções Completas em Fechaduras Eletrônicas e Controle de Acesso Onity
        </h1>

        <p className="font-display max-w-[860px] text-[clamp(17px,1.25vw,24px)] leading-[1.5] text-[#d9d9d9]">
          Da instalação física à configuração remota: garantimos segurança, controle total de fluxo e suporte técnico
          especializado para hotéis, edifícios corporativos e hospitais em todo o Brasil.
        </p>

        {/* Botões: coluna no mobile, lado a lado a partir do tablet */}
        <div className="flex flex-col gap-[16px] tablet:flex-row tablet:gap-[20px]">
          <Link
            to={LINK_FORMULARIO}
            className="font-display inline-flex items-center justify-center gap-[12px] rounded-full bg-[#3484f7] px-[clamp(24px,1.9vw,36px)] py-[clamp(14px,1.1vw,20px)] text-[clamp(16px,1.15vw,22px)] font-semibold shadow-[0_8px_28px_rgba(52,132,247,0.45)] transition-colors hover:bg-[#2a6fd6]"
          >
            Solicitar orçamento
            <Icone nome="seta" className="size-[24px] shrink-0" />
          </Link>
          <BotaoWhatsapp className="border-2 border-solid border-white text-white hover:bg-white/10">
            Falar com um especialista
          </BotaoWhatsapp>
        </div>

        {/* Atalhos para cada serviço */}
        <nav aria-label="Serviços desta página">
          <ul className="flex flex-col gap-[12px] tablet:flex-row tablet:flex-wrap tablet:gap-[16px]">
            {servicos.map((servico) => (
              <li key={servico.id}>
                <a
                  href={`#${servico.id}`}
                  className="font-display flex items-center gap-[10px] rounded-[14px] border border-solid border-white/20 bg-white/8 px-[18px] py-[12px] text-[clamp(15px,0.95vw,18px)] font-medium transition-colors hover:border-[#3484f7] hover:bg-[#3484f7]/15"
                >
                  <Icone nome={servico.icone} className="size-[22px] shrink-0 text-[#3484f7]" />
                  {servico.atalho}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}

export default ServicosHero
