import { Routes, Route } from 'react-router-dom'
import VideoBackground from './components/VideoBackground'
import Header from './components/Header'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <VideoBackground />
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privatumo-politika" element={<Privacy />} />
        <Route path="/naudojimosi-salygos" element={<Terms />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <CookieBanner />
    </div>
  )
}
