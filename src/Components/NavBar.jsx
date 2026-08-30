import React from 'react'
import { Camera, Heart, Search } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav class="bg-purple-900 text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <a href="#" className="text-xl font-bold tracking-wide">Hey</a>

        <div className="hidden md:flex items-center space-x-8 font-medium">
          <a href="#" className="hover:text-purple-200 transition-colors">Home</a>
          <a href="#" className="hover:text-purple-200 transition-colors">About</a>
          <a href="#" className="hover:text-purple-200 transition-colors">Service</a>
          <a href="#" className="hover:text-purple-200 transition-colors">Blog</a>
          <a href="#" className="hover:text-purple-200 transition-colors">Help</a>
        </div>

        <div className="hidden md:flex items-center">
          <button className="hover:text-purple-200">
            <Heart />
          </button>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 space-y-2 pt-2 border-t border-purple-800">
          <a href="#" className="block py-2 px-3 rounded hover:bg-purple-800">Home</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-purple-800">About</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-purple-800">Service</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-purple-800">Blog</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-purple-800">Help</a>
        </div>
      )}
    </nav>
  );
}