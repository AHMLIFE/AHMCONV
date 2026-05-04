"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-[9999] top-0 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group z-[10000]">
            <div className="w-11 h-11 rounded-full overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.5)] bg-transparent ring-2 ring-purple-500/30 group-hover:shadow-[0_0_25px_rgba(147,51,234,0.7)] group-hover:ring-purple-500/50 transition-all duration-300 shrink-0">
              <Image 
                src="/logo.png" 
                alt="AHMCONV Logo" 
                width={44} 
                height={44} 
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-500 hidden sm:block">
              AHMCONV
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
            <Link href="/" className="hover:text-white transition-colors duration-200">Home</Link>
            <Link href="/about" className="hover:text-white transition-colors duration-200">About</Link>
            <Link href="/faq" className="hover:text-white transition-colors duration-200">FAQ</Link>
          </div>

          {/* Mobile Menu Toggle (Hamburger) */}
          <div 
            className="md:hidden flex flex-col justify-between w-7 h-5 cursor-pointer z-[10000]" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className={`block w-full h-[2px] bg-white rounded-3xl transition-all duration-300 ${isOpen ? 'transform translate-y-[9px] rotate-45' : ''}`}></span>
            <span className={`block w-full h-[2px] bg-white rounded-3xl transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-full h-[2px] bg-white rounded-3xl transition-all duration-300 ${isOpen ? 'transform -translate-y-[9px] -rotate-45' : ''}`}></span>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Slide */}
      <div 
        className={`fixed top-0 right-0 w-full h-[100dvh] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] z-[9998] md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <Link href="/" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-white hover:text-purple-400 transition-colors">Home</Link>
        <Link href="/about" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-white hover:text-purple-400 transition-colors">About</Link>
        <Link href="/faq" onClick={() => setIsOpen(false)} className="text-2xl font-semibold text-white hover:text-purple-400 transition-colors">FAQ</Link>
      </div>
    </nav>
  );
}
