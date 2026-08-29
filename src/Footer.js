/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import Logo from './assets/Logo.png';
import Calling from "./assets/Calling.png";
import Message from "./assets/Message.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <section className="w-full flex flex-col items-center mt-10 lg:mt-20 relative z-10">
      <div className="max-w-[1400px] w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20">
        {/* Main Footer Box */}
        <div
          className="w-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col shadow-sm"
          style={{
            borderRadius: '40px',
            border: '1px solid #D6DDED',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F6F9FF 100%)'
          }}
        >
          <div className="flex flex-col lg:flex-row justify-between w-full gap-10 lg:gap-0">
            {/* Left Side */}
            <div className="flex flex-col w-full lg:max-w-[400px]">
              <img src={Logo} alt="SwipeNGrow" className="h-[80px] lg:h-[160px] object-contain lg:-mb-8 lg:-mt-7 lg:-ml-6 origin-left self-start mb-4" />
              <p className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px] text-[#8987A1] font-['Poppins'] font-regular mb-6 leading-[1.8] lg:ml-5">
                Ready to build a smarter financial future? Get started with SwipeNGrow today and watch your savings work harder for you.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-8 text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px] text-[#404040] font-regular font-['inter'] mb-8 lg:ml-5">
                <a href="tel:+919000012146" className="flex items-center gap-2 hover:text-[#234897] transition-colors">
                  <img src={Calling} alt="Calling" className='w-4 h-4' />
                  +91 9000012146
                </a>
                <a href="mailto:info@swipengrow.com" className="flex items-center gap-2 hover:text-[#234897] transition-colors">
                  <img src={Message} alt="Message" className='w-4 h-4' />
                  info@swipengrow.com
                </a>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] md:text-[12.5px] lg:text-[12.5px] xl:text-[13px] 2xl:text-[13px] text-[#8987A1] font-['inter'] lg:mt-6 lg:ml-5">
                Made with 
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#ef4444" xmlns="http://www.w3.org/2000/svg" className="mt-[1px]">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                to help your savings grow.
              </div>
            </div>
            {/* Right Side */}
            <div className="flex flex-col items-start lg:items-end w-full lg:w-1/2">
              {/* Navigation */}
              <div className="flex flex-wrap gap-4 lg:gap-9 text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px] font-['inter'] text-[#000000] mb-8 lg:mb-11 mt-2 lg:mt-4">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-blue-600 transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Home
                </Link>
                <Link
                  to="/team" 
                  className="hover:text-[#234897]"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Team
                </Link>
                <Link
                  to="/"
                  className="hover:text-[#234897]"
                  onClick={(e) => {
                    if (window.location.pathname === '/') {
                      e.preventDefault();
                      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setTimeout(() => {
                        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }}
                >
                  How it Works
                </Link>
                <Link
                  to="/it-&-technology" 
                  className="hover:text-[#234897]"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Portfolio
                </Link>
              </div>
              {/* Subscribe text */}
              <p className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px] text-[#8987A1] font-['inter'] text-left lg:text-left w-full lg:max-w-[310px] mb-6 leading-[1.6]">
                Subscribe to get the latest updates on finance, investments, and market insights.
              </p>
              {/* Input field */}
              <div className="relative w-full max-w-[310px] mb-8 lg:mb-5 rounded-full p-[1px] bg-gradient-to-r from-black to-white">
                <div className="relative w-full h-full bg-white rounded-full">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full h-12 rounded-full pl-6 pr-[110px] text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px] outline-none font-['Manrope'] bg-transparent text-[#333333]"
                  />
                  <button className="absolute right-1 top-1 bottom-1 bg-[#00A859] text-white px-4 lg:px-5 rounded-full text-[12px] lg:text-[13px] font-semibold hover:bg-[#008f4c] transition-colors font-['Manrope'] z-10">
                    Get Listed
                  </button>
                </div>
              </div>
              {/* Social Icons */}
              <div className="flex gap-4 mb-5">
                {/* Facebook */}
                <a href="https://www.facebook.com/swipengrow/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm hover:opacity-80">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                {/* Twitter (X) */}
                <a href="https://x.com/swipengrow88364" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm hover:opacity-80">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href="https://www.linkedin.com/company/swipengrow/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm hover:opacity-80">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a href="https://www.instagram.com/swipe_n_grow/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm hover:opacity-80">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                    <path d="M7.75 2h8.5C19.42 2 22 4.58 22 7.75v8.5c0 3.17-2.58 5.75-5.75 5.75h-8.5C4.58 22 2 19.42 2 16.25v-8.5C2 4.58 4.58 2 7.75 2zM12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8.2c-1.76 0-3.2-1.44-3.2-3.2s1.44-3.2 3.2-3.2 3.2 1.44 3.2 3.2-1.44 3.2-3.2 3.2zm4.5-9.45c-.49 0-.89.4-.89.89 0 .49.4.89.89.89.49 0 .89-.4.89-.89 0-.49-.4-.89-.89-.89z" />
                  </svg>
                </a>
                {/* Telegram */}
                <a href="https://t.me/swipe_n_grow" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm hover:opacity-80">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                    <path d="M22 2L2.8 9.4c-1.3.5-1.3 1.3-.2 1.7l4.9 1.5 1.9 6c.2.7.1 1 .9 1l2.7-2.6 5.5 4.1c1 .6 1.7.3 2-.9L24 3.9C24.4 2.4 23.5 1.7 22 2z" />
                  </svg>
                </a>
              </div>
              {/* Links */}
              <div className="flex gap-3 text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px] text-[#000000] font-['Roboto'] font-medium">
                <a href="#" className="hover:text-gray-800">Privacy Policy</a>
                <span className='text-[#000000]'>|</span>
                <a href="#" className="hover:text-[#000000]">Terms & Conditions</a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="w-full py-3 min-h-[52px] flex items-center justify-center px-4 text-center"
          style={{
            background: 'linear-gradient(90deg, #FFFFFF 0%, #D6DDED 50%, #FFFFFF 100%)',
          }}
        >
          <span
            style={{
              color: '#020202',
              fontWeight: 300,
              fontFamily: 'Roboto',
            }}
            className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px]"
          >
            © Copyright 2026 - SwipeNGrow Private Limited. All Rights Reserved
          </span>
        </div>
      </div>
    </section>
  );
}


