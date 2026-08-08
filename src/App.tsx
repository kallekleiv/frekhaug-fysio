import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import TryggRygg from './pages/TryggRygg'
import Ansatte from './pages/Ansatte'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trygg-rygg" element={<TryggRygg />} />
            <Route path="/ansatte" element={<Ansatte />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
