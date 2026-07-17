'use client'; // Indispensable pour utiliser l'état React

import './globals.css';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        
        <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            
            <a href="/" className="text-xl font-bold text-blue-700 tracking-tight">
              Smart Home Oman
            </a>

            {/* Navigation Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              {['Home', 'Services', 'Products'].map((item) => (
                <a key={item} href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">
                  {item}
                </a>
              ))}
              <a href="/contact" className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 transition-all">
                Contact
              </a>
            </nav>

            {/* Bouton Burger Mobile */}
            <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Menu Mobile Déroulant */}
          {isOpen && (
            <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-xl">
              {['Home', 'Services', 'Products', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                  className="text-lg font-semibold text-gray-800 py-2 border-b border-gray-50"
                  onClick={() => setIsOpen(false)} // Ferme le menu au clic
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </header>

        <main>{children}</main>

        <footer className="py-12 bg-gray-900 text-white text-center">
          <p className="text-sm opacity-60">© 2026 Smart Home System - Proudly serving Oman</p>
        </footer>
      </body>
    </html>
  );
}