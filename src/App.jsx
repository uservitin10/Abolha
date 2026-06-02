import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Manifesto from './pages/Manifesto'
import Agenda from './pages/Agenda'
import Parcerias from './pages/Parcerias'
import Transparencia from './pages/Transparencia'
import Contato from './pages/Contato'
import NoticiaTagua from './pages/NoticiaTagua'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppInner() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/manifesto" element={<Manifesto />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/noticias" element={<NoticiaTagua />} />
        <Route path="/noticias/tagua-rock-2026" element={<NoticiaTagua />} />
        <Route path="/parcerias" element={<Parcerias />} />
        <Route path="/transparencia" element={<Transparencia />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
