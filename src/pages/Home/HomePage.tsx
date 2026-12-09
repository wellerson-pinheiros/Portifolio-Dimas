import Banner from '../../components/Banner'
import SobreOnityCard from '../../components/sobreOnityCard'
import Testimonials from '../../components/Testimonials'
import Produtos from '../../components/Produtos'
import Solucoes from '../../components/Solucoes'
import QuemSomos from '../../components/QuemSomos'
import Contato from '../../components/Contato'
import Faq from '../../components/Faq'

function HomePage() {
  return (
    <main>
      <Banner />
      <section className="flex justify-center bg-[#101127] px-[16px] py-[clamp(48px,6vw,120px)]">
        <SobreOnityCard />
      </section>
      <Produtos />
      <Solucoes />
      <section>
        <Testimonials/>
      </section>
      <QuemSomos />
      <Contato />
      <Faq />
    </main>
  )
}

export default HomePage
