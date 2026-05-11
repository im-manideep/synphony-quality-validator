import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-synphony-dark border-b border-synphony-gray sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold flex items-center gap-2">
              <span className="text-white">synphony</span>
              <span className="text-synphony-orange">QV™</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
              About
            </Link>
            <Link to="/tutorial" className="text-gray-300 hover:text-white transition-colors">
              Tutorial
            </Link>
            <Link to="/examples" className="text-gray-300 hover:text-white transition-colors">
              Examples
            </Link>
            <Link to="/analyzer" className="btn-primary text-sm">
              Try Analyzer
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white hover:text-synphony-orange transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-synphony-gray border-t border-synphony-gray-light">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link 
              to="/about" 
              className="block px-3 py-2 text-white hover:bg-synphony-gray-light rounded transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/tutorial" 
              className="block px-3 py-2 text-white hover:bg-synphony-gray-light rounded transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Tutorial
            </Link>
            <Link 
              to="/examples" 
              className="block px-3 py-2 text-white hover:bg-synphony-gray-light rounded transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Examples
            </Link>
            <Link 
              to="/analyzer" 
              className="block px-3 py-2 text-synphony-orange hover:bg-synphony-gray-light rounded transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Try Analyzer →
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
