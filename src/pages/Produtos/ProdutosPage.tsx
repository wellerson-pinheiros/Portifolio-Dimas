import Header from '../../components/Header'
import CatalogoProdutos from '../../components/CatalogoProdutos'
import CarrosselVideos from '../../components/CarrosselVideos'

/**
 * Página de produtos (Figma: frame "Produtos"), em /produtos.
 * Abre pelo menu "Produtos" ou pelo botão "Conheça todos os produtos" da home.
 * Catálogo com filtros e paginação, texto sobre as fechaduras e carrossel de vídeos.
 */
function ProdutosPage() {
  return (
    <div className="relative bg-[#101127]">
      <Header />

      <main className="flex flex-col gap-[clamp(56px,5.2vw,100px)] pb-[clamp(56px,5.2vw,100px)] pt-[calc(clamp(72px,7.3vw,100px)+clamp(40px,4vw,80px))]">
        <CatalogoProdutos />

        {/* Texto sobre as fechaduras */}
        <section aria-labelledby="fechaduras-titulo" className="px-[16px] text-white">
          <div className="mx-auto flex max-w-[1066px] flex-col gap-[clamp(20px,2.3vw,44px)] text-center laptop:text-left">
            <h2
              id="fechaduras-titulo"
              className="font-display text-[clamp(24px,2vw,38px)] font-bold leading-[1.2] tracking-[-0.02em]"
            >
              Fechaduras Dimas - Segurança e tecnologia para o seu dia a dia
            </h2>
            <p className="font-display text-[clamp(16px,1.05vw,20px)] leading-[1.5] tracking-[-0.02em]">
              Transformamos tecnologia em soluções reais e confiáveis. Especializados em controle de acesso e suporte
              técnico, oferecemos serviços que garantem segurança, eficiência e tranquilidade para nossos clientes.
              Aqui, cada projeto é tratado com atenção, dedicação e inovação, porque acreditamos que a tecnologia deve
              facilitar a vida das pessoas e otimizar processos.
            </p>
          </div>
        </section>

        <CarrosselVideos />
      </main>
    </div>
  )
}

export default ProdutosPage
