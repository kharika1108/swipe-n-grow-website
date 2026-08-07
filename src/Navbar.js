import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import swipeLogo from './assets/Logo.png';

export default function Navbar({ isSignUp = false, showLogo = true }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  
  const isPortfolioActive = () => {
    return ['/real-estate', '/automobile', '/portfolio', '/ev-sector'].includes(location.pathname);
  };

  return (
    <header className="absolute top-0 left-0 w-full px-6 lg:px-16 py-6 lg:py-8 flex items-center justify-between z-50">
      
      {/* Mobile Menu Button (Hamburger) */}
      {!isSignUp && (
        <button 
          className="lg:hidden z-[60] flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      )}

      {/* Left Area (Desktop) */}
      {isSignUp ? (
        <div className="flex items-center">
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[120px] lg:w-[160px] h-auto object-contain" />
        </div>
      ) : (
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-regular text-[#000000] tracking-wide font-['Poppins']">
          <Link to="/" className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Home</Link>
          <Link to="/plans" className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/plans') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Plans</Link>
          <Link to="/calculator" className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/calculator') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Calculator</Link>
          <div className="relative group">
            <button 
              className={`transition-colors px-4 py-1.5 rounded-full inline-flex items-center gap-1 focus:outline-none ${isPortfolioActive() ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}
            >
              Portfolio
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[1px]"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 flex flex-col py-2">
              <Link to="/real-estate" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/real-estate') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>Real Estate</Link>
              <Link to="/automobile" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/automobile') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>Auto Mobile</Link>
              <Link to="/it-&-technology" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/it-&-technology') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>IT & Technology</Link>
              <Link to="/ev-sector" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/ev-sector') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>EV</Link>
            </div>
          </div>
        </nav>
      )}

      {/* Center Area (Logo) */}
      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${isSignUp ? 'hidden lg:block' : ''}`}>
        {(!isSignUp && showLogo) && (
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[120px] lg:w-[160px] h-auto object-contain" />
        )}
      </div>

      {/* Right Nav (Desktop) */}
      <nav className="hidden lg:flex items-center gap-6 text-[13px] font-regular text-[#000000] tracking-wide font-['Poppins']">
        <Link to="/team" className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/team') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Team</Link>
        <a href="#" className="hover:text-green-600 transition-colors">Pricing</a>
        <a href="#" className="hover:text-green-600 transition-colors">Contact Us</a>
        <Link to="/signup" className="bg-[#00A651] text-white px-7 py-2.5 rounded-full text-[12px] font-bold hover:bg-[#008C44] transition-colors tracking-wide">
          Get Started
        </Link>
      </nav>

      {/* Mobile Menu Overlay */}
      {!isSignUp && (
        <div className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col items-center justify-center`}>
          <nav className="flex flex-col items-center gap-6 text-[18px] font-medium text-[#000000] tracking-wide font-['Poppins']">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Home</Link>
            <Link to="/plans" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/plans') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Plans</Link>
            <Link to="/calculator" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/calculator') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Calculator</Link>
            <div className="flex flex-col items-center">
              <button className={`transition-colors flex items-center gap-1 focus:outline-none text-[18px] font-medium tracking-wide font-['Poppins'] ${isPortfolioActive() ? 'text-[#23489F]' : 'hover:text-green-600'}`}>
                Portfolio
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[1px]"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div className="flex flex-col items-center gap-3 mt-3 text-[14px] text-gray-500">
                <Link to="/real-estate" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/real-estate') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>Real Estate</Link>
                <Link to="/automobile" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/automobile') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>Auto Mobile</Link>
                <Link to="/portfolio" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/portfolio') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>IT & Technology</Link>
                <Link to="/ev-sector" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/ev-sector') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>EV</Link>
              </div>
            </div>
            <div className="w-12 h-[1px] bg-gray-200 my-2"></div>
            <Link to="/team" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/team') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Team</Link>
            <a href="#" className="hover:text-green-600 transition-colors">Pricing</a>
            <a href="#" className="hover:text-green-600 transition-colors">Contact Us</a>
            <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="bg-[#00A651] text-white px-8 py-3 rounded-full text-[14px] font-bold hover:bg-[#008C44] transition-colors tracking-wide mt-4">
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
