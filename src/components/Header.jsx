import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-red-100 shadow-lg sticky top-0 z-50">
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="text-3xl group-hover:animate-pulse">❤️</div>
          <span className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
            Swasthdaan
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className="relative text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 group"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            to="/about" 
            className="relative text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 group"
          >
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            to="/donor-registration" 
            className="relative text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 group"
          >
            Become Donor
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            to="/request-organ" 
            className="relative text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 group"
          >
            Request Organ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* CTA Button & Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Link 
            to="/login" 
            className="hidden md:block px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-full hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Login
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-red-600 text-2xl p-2 hover:bg-red-50 rounded-lg transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-6 py-4 bg-white border-t border-red-100 space-y-4">
          <Link 
            to="/" 
            className="block text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            🏠 Home
          </Link>
          <Link 
            to="/about" 
            className="block text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            ℹ️ About
          </Link>
          <Link 
            to="/donor-registration" 
            className="block text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            💝 Become Donor
          </Link>
          <Link 
            to="/request-organ" 
            className="block text-gray-700 font-medium hover:text-red-600 transition-colors duration-300 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            🏥 Request Organ
          </Link>
          <Link 
            to="/login" 
            className="block w-full text-center px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-full hover:from-red-700 hover:to-red-800 transition-all duration-300 mt-4"
            onClick={() => setIsMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
