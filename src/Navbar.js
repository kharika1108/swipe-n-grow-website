import React from 'react';
import { Link } from 'react-router-dom';
import swipeLogo from './assets/Logo.png';

export default function Navbar({ isSignUp = false, showLogo = true }) {
  return (
    <header className="absolute top-0 left-0 w-full px-16 py-8 flex items-center justify-between z-10">
      {/* Left Area */}
      {isSignUp ? (
        <div className="flex items-center">
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[160px] h-auto object-contain" />
        </div>
      ) : (
        <nav className="flex items-center gap-10 text-[12px] font-semibold text-gray-800 tracking-wide">
          <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
          <a href="#" className="hover:text-green-600 transition-colors">Plans</a>
          <a href="#" className="hover:text-green-600 transition-colors">Calculator</a>
          <a href="#" className="hover:text-green-600 transition-colors">Portfolio</a>
        </nav>
      )}

      {/* Center Area */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {(!isSignUp && showLogo) && (
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[160px] h-auto object-contain" />
        )}
      </div>

      {/* Right Nav */}
      <nav className="flex items-center gap-10 text-[12px] font-semibold text-gray-800 tracking-wide">
        <a href="#" className="hover:text-green-600 transition-colors">Team</a>
        <a href="#" className="hover:text-green-600 transition-colors">Pricing</a>
        <a href="#" className="hover:text-green-600 transition-colors">Contact Us</a>
        <Link to="/signup" className="bg-black text-white px-7 py-2.5 rounded-full text-[12px] font-bold hover:bg-gray-800 transition-colors tracking-wide">
          Get Started
        </Link>
      </nav>
    </header>
  );
}
