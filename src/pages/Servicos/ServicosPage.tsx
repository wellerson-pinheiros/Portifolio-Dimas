import { CoberturaNacional, ServicoDetalhado, ServicosHero, servicos } from '../../components/Servicos'

/**
 * Página de Serviços (Figma: "Página - Serviços (Desktop)"), em /servicos.
 * Hero, uma seção detalhada por serviço (foto alternando de lado no laptop+) e o bloco de cobertura nacional.
 */
function ServicosPage() {
  return (
    <main className="bg-[#101127]">
      <ServicosHero />
      {servicos.map((servico, indice) => (
        <ServicoDetalhado
          key={servico.id}
          servico={servico}
          imagemDireita={indice % 2 === 0}
          fundoEscuro={indice % 2 === 0}
          degradeNoTopo={indice === 0}
        />
      ))}
      <CoberturaNacional />
    </main>
  )
}

export default ServicosPage
