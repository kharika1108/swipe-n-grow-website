/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import swipeLogo from './assets/Logo.png';

export default function Navbar({ isSignUp = false, showLogo = true }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsPortfolioOpen(false);
  }, [location]);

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
          <Link to="/" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Home</Link>
          <Link to="/plans" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/plans') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Plans</Link>
          <Link to="/calculator" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/calculator') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Calculator</Link>
          <div
            className="relative group"
            onMouseEnter={() => setIsPortfolioOpen(true)}
            onMouseLeave={() => setIsPortfolioOpen(false)}
          >
            <button
              onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
              className={`transition-colors px-4 py-1.5 rounded-full inline-flex items-center gap-1 focus:outline-none ${isPortfolioActive() ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}
            >
              Portfolio
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[1px]"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div className={`absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg transition-all duration-200 z-50 flex flex-col py-2 ${isPortfolioOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
              <Link to="/it-&-technology" onClick={() => window.scrollTo(0, 0)} className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/it-&-technology') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>IT & Technology</Link>
              <Link to="/ev-sector" onClick={() => window.scrollTo(0, 0)} className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/ev-sector') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>EV</Link>
              <Link to="/real-estate" onClick={() => window.scrollTo(0, 0)} className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/real-estate') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>Real Estate</Link>
              <Link to="/automobile" onClick={() => window.scrollTo(0, 0)} className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/automobile') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>Auto Mobile</Link>
            </div>
          </div>
        </nav>
      )}

      {/* Center Area (Logo) */}
      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${isSignUp ? 'hidden lg:block' : ''}`}>
        {(!isSignUp && showLogo) && (
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[120px] lg:w-[230px] h-auto object-contain" />
        )}
      </div>

      {/* Right Nav (Desktop) */}
      <nav className="hidden lg:flex items-center gap-6 text-[13px] font-regular text-[#000000] tracking-wide font-['Poppins']">
        <Link to="/team" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-4 py-1.5 rounded-full ${isActive('/team') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Team</Link>
        <a href="#" className="hover:text-green-600 transition-colors">Contact Us</a>
        <Link to="/signup" onClick={() => window.scrollTo(0, 0)} className="bg-[#00A651] text-white px-7 py-2.5 rounded-full text-[12px] font-bold hover:bg-[#008C44] transition-colors tracking-wide">
          Get Started
        </Link>
      </nav>

      {/* Mobile Menu Overlay */}
      {!isSignUp && (
        <div className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 transition-all duration-400 ease-in-out lg:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'} flex flex-col items-center justify-center pt-16`}>
          <nav className={`flex flex-col items-center gap-2 text-[20px] font-semibold text-[#000000] tracking-wide font-['Poppins'] w-full px-8 transition-transform duration-500 ${isMenuOpen ? 'translate-y-0' : 'translate-y-10'}`}>
            <Link to="/" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors w-full text-center py-3 border-b border-gray-100 ${isActive('/') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Home</Link>
            <Link to="/plans" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors w-full text-center py-3 border-b border-gray-100 ${isActive('/plans') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Plans</Link>
            <Link to="/calculator" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors w-full text-center py-3 border-b border-gray-100 ${isActive('/calculator') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Calculator</Link>

            <div className="flex flex-col items-center w-full border-b border-gray-100 pb-5 pt-3">
              <button className={`transition-colors flex items-center justify-center gap-1.5 w-full focus:outline-none text-[20px] font-semibold tracking-wide font-['Poppins'] ${isPortfolioActive() ? 'text-[#23489F]' : 'hover:text-green-600'}`}>
                Portfolio
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-[2px]"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <div className="flex flex-col items-center gap-4 mt-5 text-[15px] text-gray-600 bg-gray-50 w-full max-w-[280px] rounded-[20px] py-5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)]">
                <Link to="/it-&-technology" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors ${isActive('/it-&-technology') ? 'text-[#23489F] font-bold' : 'hover:text-[#23489F]'}`}>IT & Technology</Link>
                <Link to="/ev-sector" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors ${isActive('/ev-sector') ? 'text-[#23489F] font-bold' : 'hover:text-[#23489F]'}`}>EV</Link>
                <Link to="/real-estate" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors ${isActive('/real-estate') ? 'text-[#23489F] font-bold' : 'hover:text-[#23489F]'}`}>Real Estate</Link>
                <Link to="/automobile" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors ${isActive('/automobile') ? 'text-[#23489F] font-bold' : 'hover:text-[#23489F]'}`}>Auto Mobile</Link>
              </div>
            </div>

            <Link to="/team" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors w-full text-center py-3 border-b border-gray-100 ${isActive('/team') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Team</Link>
            <a href="#" className="hover:text-green-600 transition-colors w-full text-center py-3 text-gray-500 font-medium text-[18px]">Contact Us</a>

            <Link to="/signup" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className="bg-gradient-to-r from-[#00A651] to-[#008C44] text-white px-10 py-4 rounded-full text-[16px] font-bold hover:shadow-lg hover:-translate-y-0.5 transition-all tracking-wide mt-6 w-full text-center max-w-[280px] shadow-md border border-[#008C44]/20">
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
