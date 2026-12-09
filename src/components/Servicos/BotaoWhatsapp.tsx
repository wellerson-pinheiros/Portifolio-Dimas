import { Link } from 'react-router-dom'
import Icone from './Icone'
import { LINK_FORMULARIO, linkWhatsapp } from './contato'

interface BotaoWhatsappProps {
  children: string
  className?: string
}

/** Abre o WhatsApp da DIMAS; sem número cadastrado, leva ao formulário de contato. */
function BotaoWhatsapp({ children, className = '' }: BotaoWhatsappProps) {
  const conteudo = (
    <>
      <Icone nome="whatsapp" className="size-[24px] shrink-0" />
      {children}
    </>
  )
  const classes = `font-display inline-flex items-center justify-center gap-[12px] rounded-full px-[clamp(24px,1.9vw,36px)] py-[clamp(14px,1.1vw,20px)] text-[clamp(16px,1.15vw,22px)] font-semibold transition-colors ${className}`

  return linkWhatsapp ? (
    <a href={linkWhatsapp} target="_blank" rel="noopener noreferrer" className={classes}>
      {conteudo}
      <span className="sr-only">(abre o WhatsApp em uma nova aba)</span>
    </a>
  ) : (
    <Link to={LINK_FORMULARIO} className={classes}>
      {conteudo}
    </Link>
  )
}

export default BotaoWhatsapp
