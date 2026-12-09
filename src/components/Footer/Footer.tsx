import logoDimas from '../../assets/figma/logo-dimas.png'
import instagram from '../../assets/figma/footer/instagram.png'
import facebook from '../../assets/figma/footer/facebook.png'
import twitter from '../../assets/figma/footer/twitter.png'
import { Link } from 'react-router-dom'

/**
 * Rodapé do site (Figma: "Wireframe - Footer").
 * Laptop+: marca e três colunas de links lado a lado.
 * Tablet: marca em cima e colunas em grade.
 * Mobile: tudo em coluna, centralizado.
 */

// TODO: trocar pelos perfis reais da Dimas.
const redesSociais = [
  { nome: 'Instagram', icone: instagram, href: '#' },
  { nome: 'Facebook', icone: facebook, href: '#' },
  { nome: 'Twitter', icone: twitter, href: '#' },
]

const navegacao = [
  { label: 'Início', href: '/' },
  { label: 'Produtos', href: '/produtos' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Soluções', href: '/#solucoes' },
  { label: 'Quem somos', href: '/#quem-somos' },
  { label: 'Dúvidas frequentes', href: '/#faq' },
  { label: 'Contato', href: '/#contato' },
]

const servicos = ['Suporte e manutenção', 'Upgrades e modernização', 'Projetos e treinamento', 'Integração com elevadores']

// TODO: trocar pelos dados reais de contato.
const contato = ['(00) 0000-0000', 'contato@empresa.com.br', 'Cidade / UF', 'Seg. a sex., 8h às 18h']

const tituloClass = 'font-display text-[clamp(18px,1.25vw,24px)] font-semibold text-white'
const itemClass = 'font-display text-[clamp(15px,1.05vw,20px)] text-[#d9d9d9]'

function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="bg-[#101127] px-[16px] pb-[clamp(24px,2.5vw,48px)] pt-[clamp(48px,5.2vw,100px)] text-white">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-[clamp(40px,3.3vw,64px)]">
        <div className="grid grid-cols-1 gap-[40px] text-center tablet:grid-cols-3 tablet:text-left laptop:grid-cols-[1.4fr_1fr_1fr_1fr] laptop:gap-[clamp(32px,4.2vw,80px)]">
          {/* Marca: ocupa a linha inteira no tablet */}
          <div className="flex flex-col items-center gap-[24px] tablet:col-span-3 tablet:items-start laptop:col-span-1">
            <a href="#" aria-label="DiMas, voltar ao início">
              <img src={logoDimas} alt="DiMas" className="h-[clamp(56px,4.2vw,80px)] w-auto object-contain" />
            </a>
            <p className={`${itemClass} max-w-[380px] leading-[1.5]`}>
              Suporte técnico e controle de acessos. Distribuidor autorizado Onity.
            </p>
            <ul className="flex gap-[16px]" aria-label="Redes sociais">
              {redesSociais.map((rede) => (
                <li key={rede.nome}>
                  <a
                    href={rede.href}
                    aria-label={rede.nome}
                    className="block rounded-full opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3484f7]"
                  >
                    <img src={rede.icone} alt="" className="size-[clamp(40px,2.9vw,56px)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Rodapé" className="flex flex-col gap-[18px]">
            <h2 className={tituloClass}>Navegação</h2>
            <ul className="flex flex-col gap-[14px]">
              {navegacao.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={`${itemClass} transition-colors hover:text-white hover:underline`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-[18px]">
            <h2 className={tituloClass}>Serviços</h2>
            <ul className="flex flex-col gap-[14px]">
              {servicos.map((servico) => (
                <li key={servico} className={itemClass}>
                  {servico}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[18px]">
            <h2 className={tituloClass}>Contato</h2>
            <address className="flex flex-col gap-[14px] not-italic">
              {contato.map((info) => (
                <span key={info} className={`${itemClass} break-words`}>
                  {info}
                </span>
              ))}
            </address>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col items-center gap-[16px] border-t border-solid border-[#d9d9d9]/40 pt-[clamp(24px,2.5vw,48px)] text-center tablet:flex-row tablet:justify-between tablet:text-left">
          <p className="font-display text-[clamp(14px,0.95vw,18px)] text-[#d9d9d9]">
            ©{ano} Onity Brazil. Todos os direitos reservados.
          </p>
          <ul className="font-display flex gap-[32px] text-[clamp(14px,0.95vw,18px)] text-[#d9d9d9]">
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Política de privacidade
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Termos de uso
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
