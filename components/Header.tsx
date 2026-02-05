import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) => 
    `px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
        isActive(path) 
        ? "bg-white/10 text-white border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)]" 
        : "text-white/70 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 glass-nav w-full">
      <div className="w-full max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
            <span className="material-symbols-outlined text-4xl text-gray-200 group-hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 1, 'wght' 200, 'GRAD' 200, 'opsz' 48" }}>
                public
            </span>
            <h2 className="text-white text-xl font-bold tracking-tight group-hover:text-primary transition-colors">brand</h2>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
            <Link to="/" className={linkClass("/")}>HOME</Link>
            <Link to="/about" className={linkClass("/about")}>ABOUT</Link>
            <Link to="/services" className={linkClass("/services")}>SERVICES</Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
            <button className="hidden sm:flex h-10 px-6 cursor-pointer items-center justify-center rounded-full bg-primary hover:bg-purple-600 transition-colors text-white text-sm font-bold shadow-lg shadow-purple-900/40 hover:shadow-purple-600/20">
                Get Started
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-full hover:bg-white/10 text-white transition-colors"
            >
                <span className="material-symbols-outlined">
                    {mobileMenuOpen ? 'close' : 'menu'}
                </span>
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full glass-nav border-b border-white/5 p-4 flex flex-col gap-2">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className={linkClass("/")}>HOME</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={linkClass("/about")}>ABOUT</Link>
            <Link to="/services" onClick={() => setMobileMenuOpen(false)} className={linkClass("/services")}>SERVICES</Link>
          </div>
      )}
    </header>
  );
};

export default Header;