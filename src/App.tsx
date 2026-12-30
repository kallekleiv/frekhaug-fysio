import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import PageChange from './components/PageChange'
import Home from './pages/Home'
import TryggRygg from './pages/TryggRygg'
import Ansatte from './pages/Ansatte'
import Kontakt from './pages/Kontakt'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <PageChange />
      <a href="#innhold" className="skip-link">Hopp til innhold</a>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main id="innhold" tabIndex={-1} className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trygg-rygg" element={<TryggRygg />} />
            <Route path="/ansatte" element={<Ansatte />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}
