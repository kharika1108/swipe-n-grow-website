import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import swipeLogo from './assets/Logo.png';
import LoginBackground from './LoginBackground';

export default function Navbar({ isSignUp = false, showLogo = true }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const isPortfolioActive = () => {
    return ['/real-estate', '/automobile', '/ev-sector', '/it-&-technology'].includes(location.pathname);
  };

  const [isPortfolioOpen, setIsPortfolioOpen] = useState(isPortfolioActive());

  useEffect(() => {
    if (isMenuOpen) {
      setIsPortfolioOpen(isPortfolioActive());
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [isMenuOpen, location.pathname]);

  return (
    <header className="absolute top-0 left-0 w-full px-6 lg:px-8 xl:px-16 py-6 lg:py-8 flex items-center justify-between z-50">

      {/* Mobile Menu Button (Hamburger) */}
      {!isSignUp && (
        <button
          className={`lg:hidden z-[60] flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none ${isMenuOpen ? 'fixed top-6 left-6' : 'relative'}`}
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
        <nav className="hidden lg:flex items-center gap-3 xl:gap-6 text-[13px] font-regular text-[#000000] tracking-wide font-['Poppins']">
          <Link to="/" className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full ${isActive('/') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Home</Link>
          <Link to="/plans" className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full ${isActive('/plans') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Plans</Link>
          <Link to="/calculator" className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full ${isActive('/calculator') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Calculator</Link>
          <div className="relative group">
            <button
              className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full inline-flex items-center gap-1 focus:outline-none ${isPortfolioActive() ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}
            >
              Portfolio
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[1px]"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 flex flex-col py-2">
              <Link to="/automobile" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/automobile') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>Automobile</Link>
              <Link to="/real-estate" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/real-estate') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>Real Estate</Link>
              <Link to="/it-&-technology" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/it-&-technology') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>IT & Technology</Link>
              <Link to="/ev-sector" className={`px-4 py-2 hover:bg-gray-50 transition-colors ${isActive('/ev-sector') ? 'text-[#23489F] font-semibold' : 'text-black hover:text-[#23489F]'}`}>EV</Link>
            </div>
          </div>
        </nav>
      )}

      {/* Center Area (Logo) */}
      <div className={`absolute left-[50%] xl:left-[49%] top-1/2 -translate-x-1/2 -translate-y-1/2 ${isSignUp ? 'hidden lg:block' : ''}`}>
        {(!isSignUp && showLogo) && (
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[200px] lg:w-[180px] xl:w-[260px] h-auto object-contain" />
        )}
      </div>

      {/* Right Nav (Desktop) */}
      <nav className="hidden lg:flex items-center gap-3 xl:gap-6 text-[13px] font-regular text-[#000000] tracking-wide font-['Poppins']">
        <Link to="/team" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full ${isActive('/team') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Team</Link>
        <Link to="/faq" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full ${isActive('/faq') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>FAQ's</Link>
        <Link to="/contact" onClick={() => window.scrollTo(0, 0)} className={`transition-colors px-3 xl:px-4 py-1.5 rounded-full ${isActive('/contact') ? 'bg-[#23489F] text-white' : 'hover:text-green-600'}`}>Contact Us</Link>
        <Link to="/signup" onClick={() => window.scrollTo(0, 0)} className="bg-[#00A651] text-white px-5 xl:px-7 py-2.5 rounded-full text-[12px] font-bold hover:bg-[#008C44] transition-colors tracking-wide">
          Get Started
        </Link>
      </nav>

      {/* Mobile Menu Overlay */}
      {!isSignUp && (
        <div className={`fixed inset-0 z-40 transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col w-full h-screen overflow-hidden bg-white`}>
          <div className="absolute inset-0 z-0 pointer-events-none w-full h-full overflow-hidden">
            <LoginBackground />
          </div>
          <div className="relative z-10 flex flex-col items-center w-full pt-24 pb-10 px-6 h-full">
            <nav className="flex flex-col items-center gap-5 text-[18px] font-medium text-[#000000] tracking-wide font-['Poppins'] w-full">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className={`transition-colors py-2 ${isActive('/') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Home</Link>
            <Link to="/plans" onClick={() => setIsMenuOpen(false)} className={`transition-colors py-2 ${isActive('/plans') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Plans</Link>
            <Link to="/calculator" onClick={() => setIsMenuOpen(false)} className={`transition-colors py-2 ${isActive('/calculator') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Calculator</Link>
            <div className="flex flex-col items-center w-full py-2">
              <button
                onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
                className={`transition-colors flex items-center gap-1 focus:outline-none text-[18px] font-medium tracking-wide font-['Poppins'] ${isPortfolioActive() ? 'text-[#23489F]' : 'hover:text-green-600'}`}
              >
                Portfolio
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-[1px] transition-transform duration-300 ${isPortfolioOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out w-full ${isPortfolioOpen ? 'max-h-[300px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}>
                <div className="flex flex-col items-center gap-4 text-[15px] text-gray-500 bg-gray-50 w-full rounded-2xl py-4">
                  <Link to="/automobile" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/automobile') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>Automobile</Link>
                  <Link to="/real-estate" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/real-estate') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>Real Estate</Link>
                  <Link to="/it-&-technology" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/it-&-technology') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>IT & Technology</Link>
                  <Link to="/ev-sector" onClick={() => setIsMenuOpen(false)} className={`transition-colors ${isActive('/ev-sector') ? 'text-[#23489F] font-semibold' : 'hover:text-[#23489F]'}`}>EV</Link>
                </div>
              </div>
            </div>
            <Link to="/team" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors py-2 ${isActive('/team') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Team</Link>
            <Link to="/faq" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors py-2 ${isActive('/faq') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>FAQ's</Link>
            <Link to="/contact" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className={`transition-colors py-2 ${isActive('/contact') ? 'text-[#23489F]' : 'hover:text-green-600'}`}>Contact Us</Link>

            <Link to="/signup" onClick={() => { setIsMenuOpen(false); window.scrollTo(0, 0); }} className="bg-gradient-to-r from-[#00A651] to-[#008C44] text-white px-10 py-4 rounded-full text-[16px] font-bold hover:shadow-lg hover:-translate-y-0.5 transition-all tracking-wide mt-6 w-full text-center max-w-[280px] shadow-md border border-[#008C44]/20">Get Started
            </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
