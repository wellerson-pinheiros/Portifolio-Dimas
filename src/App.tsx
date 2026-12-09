import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/Home'
import ProdutosPage from './pages/Produtos'
import ServicosPage from './pages/Servicos'
import Footer from './components/Footer'
import Preloader from './components/Preloader'

const titulos: Record<string, string> = {
  '/': 'DiMas | Suporte técnico Onity',
  '/produtos': 'Produtos | DiMas',
  '/servicos': 'Serviços | DiMas',
}

/**
 * A cada navegação: atualiza o título da aba e rola para o topo,
 * ou para a seção do link (ex.: "/#contato").
 */
function AjustesDeNavegacao() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    document.title = titulos[pathname] ?? titulos['/']

    const alvo = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (alvo) alvo.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <AjustesDeNavegacao />
      {/* Ultrawide trava o layout em 1920px, centralizado, sem ser responsivo. */}
      <div className="mx-auto w-full ultrawide:w-[1920px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produtos" element={<ProdutosPage />} />
          <Route path="/servicos" element={<ServicosPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
