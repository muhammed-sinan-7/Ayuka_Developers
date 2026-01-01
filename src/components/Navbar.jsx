import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

 

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-3xl font-bold" style={{ 
              fontFamily: 'cursive',
              background: 'linear-gradient(to right, #4338ca, #7c3aed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Ayuka Developers
            </h1>
            <div className="flex items-center gap-4 text-xs mt-1">
              <span className="text-blue-600 font-semibold">#Your Dream</span>
              <span className="text-purple-600 font-semibold">#Our Vision</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className="px-4 py-2 text-gray-700 font-semibold hover:text-primary transition-colors"
            >
              Home
            </Link>
            
            <Link
              to="/career"
              className="px-4 py-2 text-gray-700 font-semibold hover:text-primary transition-colors"
            >
              Career
            </Link>

            {/* Services Dropdown */}
           <Link
              to="/services"
              className="px-4 py-2 text-gray-700 font-semibold hover:text-primary transition-colors"
            >
              Services
            </Link>

            <a
              href="#contact"
              className="px-4 py-2 text-gray-700 font-semibold hover:text-primary transition-colors"
            >
              Reach Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-3 space-y-1">
            <Link
              to="/"
              className="block px-4 py-3 text-gray-700 font-semibold hover:bg-gray-50 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            
            <Link
              to="/career"
              className="block px-4 py-3 text-gray-700 font-semibold hover:bg-gray-50 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Career
            </Link>

            {/* Mobile Services */}
            <Link
              to="/services"
              className="block bg-violet-700 text-white px-4 py-3 text-gray-700 font-semibold hover:bg-gray-50 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>

            <a
              href="#contact"
              className="block px-4 py-3 text-gray-700 font-semibold hover:bg-gray-50 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Reach Us
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
