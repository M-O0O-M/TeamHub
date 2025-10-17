import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Our Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200 z-50 shadow-lg shadow-gray-900/5">
      {/* Animated background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#06ABE0]/5 via-transparent to-[#07BFFA]/5 animate-pulse-slow"></div>
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#06ABE0] to-[#0496c6] bg-clip-text text-transparent">
              TeamHub
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-900 hover:text-[#06ABE0] px-3 py-2 text-sm font-semibold transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <button className="bg-gradient-to-r from-[#07BFFA] to-[#0496c6] text-white px-6 py-2 rounded-full text-sm font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-200 border border-[#06ABE0]/20 hover:from-[#06ABE0] hover:to-[#0496c6]">
              Join Our Team
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-[#06ABE0] p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-900 hover:text-[#06ABE0] block px-3 py-2 text-base font-semibold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4">
                <button className="w-full bg-gradient-to-r from-[#07BFFA] to-[#0496c6] text-white px-6 py-2 rounded-full text-sm font-bold border border-[#06ABE0]/20 hover:from-[#06ABE0] hover:to-[#0496c6] transition-all duration-200">
                  Join Our Team
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
}
