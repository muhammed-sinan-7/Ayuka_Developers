import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Differences from './components/Differences'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import WhyChooseUs from './components/WhyChooseUs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Career from './pages/Career'
import Services from './pages/Services'

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Differences />
      <Projects />
      <Testimonials />
      <WhyChooseUs />
      <Contact />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/career" element={<Career />} />
          <Route path="/services" element={<Services />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
