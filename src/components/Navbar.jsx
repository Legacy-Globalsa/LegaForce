import { useState } from 'react'
import { Icon } from '@iconify/react'
import logo from '../assets/Logo.png'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full px-6 py-6 md:px-12 flex items-center justify-between max-w-[1440px] mx-auto relative">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Legaforce Logo" className="h-16 w-auto" />
      </div>

      {/* Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8 text-sm font-normal text-gray-500">
        <a href="#expertise" className="hover:text-[#005376] transition-colors">Expertise</a>
        <a href="#industries" className="hover:text-[#005376] transition-colors">Industries</a>
        <a href="#system" className="hover:text-[#005376] transition-colors">System</a>
        <a href="#why-us" className="hover:text-[#005376] transition-colors">Why Us</a>
      </div>

      {/* Right Button */}
      <div className="hidden md:block">
        <a href="#contact" className="bg-[#005376] text-white px-5 py-2.5 rounded-full text-sm font-normal hover:bg-[#003d57] transition-all shadow-sm">
          Build workforce
        </a>
      </div>

      {/* Mobile Menu Icon */}
      <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <Icon icon={menuOpen ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear'} className="text-2xl text-gray-900" />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-2xl p-6 flex flex-col gap-4 z-50 md:hidden border-t border-gray-100">
          <a href="#expertise" className="text-sm text-gray-600 hover:text-[#005376] transition-colors" onClick={() => setMenuOpen(false)}>Expertise</a>
          <a href="#industries" className="text-sm text-gray-600 hover:text-[#005376] transition-colors" onClick={() => setMenuOpen(false)}>Industries</a>
          <a href="#system" className="text-sm text-gray-600 hover:text-[#005376] transition-colors" onClick={() => setMenuOpen(false)}>System</a>
          <a href="#why-us" className="text-sm text-gray-600 hover:text-[#005376] transition-colors" onClick={() => setMenuOpen(false)}>Why Us</a>
          <a href="#contact" className="bg-[#005376] text-white px-5 py-2.5 rounded-full text-sm font-normal text-center hover:bg-[#003d57] transition-all shadow-sm" onClick={() => setMenuOpen(false)}>
            Build workforce
          </a>
        </div>
      )}
    </nav>
  )
}
