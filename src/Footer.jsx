/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
// 1. Import your logo image here
import SwipeLogo from './assets/SwipeLogo.png'; // Make sure the extension matches (.png, .jpg, etc.)


const Footer = () => {
  return (
    <div className="w-full bg-[#F1F5F9] pt-12 pb-4 px-4 sm:px-8">
      {/* Main White Container */}
      <div className="max-w-7xl mx-auto bg-white rounded-[40px] p-6 sm:p-8 md:p-12 shadow-sm border border-gray-100">

        {/* Changed lg:flex-row to md:flex-row for better tablet responsiveness */}
        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-12 lg:gap-16">
          
          {/* --- Left Section --- */}
          <div className="flex flex-col gap-6 max-w-lg w-full">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                src={SwipeLogo}
                alt="SwipeNGrow Logo"
                className="h-14 w-auto object-contain"
                style={{
                  mixBlendMode: 'darken',
                  isolation: 'isolate',
                }}
              />
            </div>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed">
              Ready to build a smarter financial future? Get started with SwipeNGrow today and watch your savings work harder for you.
            </p>

            {/* Contact Info (Inline SVGs) */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span className="text-sm font-medium">+91 9000012146</span>
              </div>
              <div className="flex items-center gap-2 text-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span className="text-sm font-medium">info@swipengrow.com</span>
              </div>
            </div>

            {/* Made with love */}
            <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                <span>Made with to help your savings grow.</span>
            </div>
          </div>

          {/* --- Right Section --- */}
          {/* Added w-full and max-w-lg for smoother resizing on tablet */}
          <div className="flex flex-col gap-6 md:gap-8 w-full md:max-w-lg lg:max-w-md">
            
            {/* Navigation Links */}
            <div className="flex flex-wrap gap-6 md:gap-8 text-black font-medium text-sm">
              <a href="#" className="hover:text-[#10B981] transition-colors">Home</a>
              <a href="#" className="hover:text-[#10B981] transition-colors">About</a>
              <a href="#" className="hover:text-[#10B981] transition-colors">How it Works</a>
              <a href="#" className="hover:text-[#10B981] transition-colors">Services</a>
            </div>

            {/* Subscription */}
            <div className="flex flex-col gap-3 w-full">
              <p className="text-gray-500 text-sm">
                Subscribe to get the latest updates on finance, investments, and market insights.
              </p>
              {/* Input stays stacked on mobile, side-by-side on larger screens */}
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="flex-1 w-full border border-gray-200 rounded-full px-5 py-3 text-sm outline-none focus:border-[#10B981] transition-colors"
                />
                <button className="bg-[#10B981] hover:bg-[#059669] text-white font-medium px-8 py-3 rounded-full text-sm transition-colors whitespace-nowrap w-full sm:w-auto">
                  Get Listed
                </button>
              </div>
            </div>

            {/* Socials & Legal */}
            {/* Changed items-end to md:items-end so it aligns right on tablets, but stays left on phones */}
            <div className="flex flex-col items-start md:items-end gap-3 w-full mt-2">
              {/* Social Icons */}
              <div className="flex gap-3">
                <a href="#" className="bg-[#1E40AF] p-3 rounded-full text-white hover:opacity-90 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="#" className="bg-[#1E40AF] p-3 rounded-full text-white hover:opacity-90 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="#" className="bg-[#1E40AF] p-3 rounded-full text-white hover:opacity-90 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0 2 2 0 0 1 1.4 1.4 24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.56 49.56 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
                </a>
                <a href="#" className="bg-[#1E40AF] p-3 rounded-full text-white hover:opacity-90 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>

              {/* Legal Links */}
              <div className="flex gap-4 text-xs text-gray-500">
                <a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a>
                <span>|</span>
                <a href="#" className="hover:text-gray-800 transition-colors">Terms & Conditions</a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* --- Copyright Bar --- */}
    
  
   <div
  className="text-center text-xs text-gray-500 mt-8 py-4 font-medium"
  style={{
    fontFamily: "'Roboto', sans-serif",
    background: "linear-gradient(90deg, #FFFFFF 0%, #D6DDED 50%, #FFFFFF 100%)",
  }}
>
  © Copyright 2026 - SwipeNGrow Private Limites. All Right Reserved
</div>
    </div>
  );
};

export default Footer;