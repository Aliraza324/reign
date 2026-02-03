import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import leftoval from '../assets/images/leftoval.svg'
import rightoval from '../assets/images/rightoval.svg'
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  {
    name: 'Services',
    path: '/services',
    hasDropdown: true,
    dropdownItems: [
      { name: 'Consulting', path: '/services/consulting' },
      { name: 'Support', path: '/services/support' },
      { name: 'Training', path: '/services/training' },
    ],
  },
  { name: 'Donate', path: '/donate' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-[#C5A44E]' : 'text-gray-700 hover:text-[#C5A44E]'
    }`

  return (
    <header className="relative py-4 px-6 lg:px-16">
      {/* Left Oval - positioned at left corner */}
      <img
        src={leftoval}
        alt=""
        className="absolute left-0 top-0 pointer-events-none"
      />
      {/* Right Oval - positioned at right corner */}
      <img
        src={rightoval}
        alt=""
        className="absolute right-0 top-0 pointer-events-none"
      />
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Reign Logo" className="h-20 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.name} className="relative">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  onBlur={() => setTimeout(() => setIsServicesOpen(false), 150)}
                  className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#C5A44E] transition-colors duration-200"
                >
                  {link.name}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    {link.dropdownItems.map((item) => (
                      <NavLink
                        key={item.name}
                        to={item.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#FAF8F5] hover:text-[#C5A44E]"
                      >
                        {item.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink key={link.name} to={link.path} className={navLinkClass}>
                {link.name}
              </NavLink>
            )
          )}
        </nav>

        {/* Donate Now Button */}
        <Link
          to="/donate"
          className="hidden md:inline-block bg-[#C5A44E] text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-[#B8943F] transition-colors duration-200"
        >
          Donate Now
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-gray-700"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.name}>
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="flex items-center gap-1 text-sm font-medium text-gray-700"
                  >
                    {link.name}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isServicesOpen && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      {link.dropdownItems.map((item) => (
                        <NavLink
                          key={item.name}
                          to={item.path}
                          className="text-sm text-gray-600 hover:text-[#C5A44E]"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={navLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              )
            )}

            <Link
              to="/donate"
              className="inline-block bg-[#C5A44E] text-white text-sm font-medium px-6 py-2.5 rounded-full text-center hover:bg-[#B8943F] transition-colors duration-200 mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Donate Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
