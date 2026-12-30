import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import PageChange from './components/PageChange'
import Home from './pages/Home'
import TryggRygg from './pages/TryggRygg'
import Ansatte from './pages/Ansatte'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <PageChange />
      <Header />
      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trygg-rygg" element={<TryggRygg />} />
          <Route path="/ansatte" element={<Ansatte />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
