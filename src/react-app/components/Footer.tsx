import { Twitter, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      {/* Background with CryptoApe-inspired styling */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900"></div>
      
      {/* Subtle overlay with brand colors */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#06ABE0]/10 via-transparent to-[#0496c6]/10 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-800/30 to-transparent animate-float-slow"></div>
      </div>
      
      {/* Floating elements with brand colors */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-16 h-16 bg-[#06ABE0]/15 rounded-full animate-float-slow blur-lg"></div>
        <div className="absolute bottom-20 right-32 w-20 h-20 bg-[#07BFFA]/10 rounded-full animate-bounce-slow delay-700 blur-lg"></div>
        <div className="absolute top-1/3 right-10 w-12 h-12 bg-[#0496c6]/20 rounded-full animate-float delay-500 blur-md"></div>
      </div>
      
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#07BFFA] to-[#0496c6] bg-clip-text text-transparent">
              TeamHub
            </h3>
            <p className="text-gray-300 leading-relaxed font-medium">
              Building exceptional teams and delivering innovative solutions that make a difference in the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">About Us</a></li>
              <li><a href="#team" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Our Team</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Services</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Careers</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Web Development</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Mobile Apps</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">UI/UX Design</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Consulting</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Digital Marketing</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#06ABE0]" />
                <span className="text-gray-300 font-medium">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#06ABE0]" />
                <span className="text-gray-300 font-medium">hello@teamhub.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#06ABE0] mt-0.5" />
                <span className="text-gray-300 font-medium">
                  123 Innovation Drive<br />
                  Tech City, TC 12345<br />
                  United States
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm font-medium">
            © 2024 TeamHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-200 font-medium">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-200 font-medium">
              Terms of Service
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-200 font-medium">
              Cookie Policy
            </a>
          </div>
        </div>
        </div>
      </div>

      {/* Floating Contact Button */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40">
        <button className="bg-gradient-to-r from-[#07BFFA] to-[#0496c6] text-white p-4 rounded-l-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 writing-mode-vertical">
          <span className="text-sm font-semibold tracking-wider" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            Get a Free Quote
          </span>
        </button>
      </div>
    </footer>
  );
}
