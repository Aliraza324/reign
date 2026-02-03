import { NavLink } from 'react-router-dom'
import footerLogo from '../assets/images/footerLogo.png'
import { MapPin, Mail, Twitter, Linkedin, Instagram } from 'lucide-react'

const Footer = () => {
  return (
    <footer>
      {/* CTA Section */}
      <div className="px-4 relative z-10 mb-[-50px]">
        <div className="max-w-5xl mx-auto bg-[#5D4003] rounded-2xl px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              Work With Us to Create Change
            </h3>
            <p className="mt-2 text-sm text-gray-300 max-w-sm leading-relaxed">
              Book training, invite us to speak, or support our work in creating safer
              systems for children and survivors.
            </p>
          </div>
          <div className="flex items-center gap-6 flex-shrink-0">
            <NavLink
              to="/support"
              className="px-6 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-full hover:bg-gray-100 transition-colors"
            >
              Support Our Work
            </NavLink>
            <NavLink to="/donate" className="text-sm text-white hover:underline">
              Donate Today
            </NavLink>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-[#1A1A1A] px-4 pt-20 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Logo & Info */}
            <div>
              <img src={footerLogo} alt="REIGN" className="h-16 mb-4" />
              <p className="text-sm text-gray-400 mb-4">
                Survivor-Led Education, Training & Advocacy
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <MapPin size={16} className="text-[#BF9B4F]" />
                  <span>United Kingdom</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Mail size={16} className="text-[#BF9B4F]" />
                  <span>info@reigncollective.org.uk</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { name: 'About Us', path: '/about' },
                  { name: 'Our Work', path: '/our-work' },
                  { name: 'Training', path: '/training' },
                  { name: 'Get Involved', path: '/get-involved' },
                  { name: 'Contact', path: '/contact' },
                ].map((link) => (
                  <li key={link.name}>
                    <NavLink
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Follow Us */}
            <div>
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-[#2A2A2A] text-gray-400 hover:text-white hover:bg-[#3A3A3A] transition-colors"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-[#2A2A2A] text-gray-400 hover:text-white hover:bg-[#3A3A3A] transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-md bg-[#2A2A2A] text-gray-400 hover:text-white hover:bg-[#3A3A3A] transition-colors"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-xs text-gray-500">
              © 2024 REIGN Collective. All rights reserved. | Registered Charity
            </p>
            <div className="flex items-center gap-6">
              <NavLink
                to="/terms"
                className="text-xs text-gray-500 hover:text-white transition-colors"
              >
                Terms Of Services
              </NavLink>
              <NavLink
                to="/privacy"
                className="text-xs text-gray-500 hover:text-white transition-colors"
              >
                Privacy Policy
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
