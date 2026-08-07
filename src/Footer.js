import React from 'react';
import Logo from './assets/Logo.png';
import Calling from "./assets/Calling.png";
import Message from "./assets/Message.png";
import Instagram from "./assets/Instagram.png";
import LinkedIn from "./assets/LinkedIn.png";
import Youtube from "./assets/Youtube.png";
import Facebook from "./assets/Facebook.png";
import Heart from "./assets/Heart.png";

export default function Footer() {
  return (
    <section className="w-full flex flex-col items-center mt-10 md:mt-20 relative z-10">
      <div className="max-w-[1200px] w-full px-4 md:px-10 lg:px-20">
        {/* Main Footer Box */}
        <div
          className="w-full p-6 md:p-12 flex flex-col shadow-sm"
          style={{
            borderRadius: '40px',
            border: '1px solid #D6DDED',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F6F9FF 100%)'
          }}
        >
          <div className="flex flex-col md:flex-row justify-between w-full gap-10 md:gap-0">
            {/* Left Side */}
            <div className="flex flex-col w-full md:max-w-[400px]">
              <img src={Logo} alt="SwipeNGrow" className="h-[80px] md:h-[160px] object-contain md:-mb-8 md:-mt-7 md:-ml-6 origin-left self-start mb-4" />
              <p className="text-[13px] text-[#8987A1] font-['Poppins'] font-regular mb-6 leading-[1.8] md:ml-5">
                Ready to build a smarter financial future? Get started with <br className="hidden md:block" />SwipeNGrow today and watch your savings work harder <br className="hidden md:block" />for you.
              </p>
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 text-[13px] text-[#404040] font-regular font-['inter'] mb-8 md:ml-5">
                <div className="flex items-center gap-2">
                  <img src={Calling} className='w-4 h-4' />
                  +91 9000012146
                </div>
                <div className="flex items-center gap-2">
                  <img src={Message} className='w-4 h-4' />
                  info@swipengrow.com
                </div>
              </div>
              <div className="flex items-center gap-2 text-[12.5px] text-[#8987A1] font-['inter'] md:mt-6 md:ml-5">
                <img src={Heart} className='w-3 h-3' />
                Made with to help your savings grow.
              </div>
            </div>
            {/* Right Side */}
            <div className="flex flex-col items-start md:items-end w-full md:w-1/2">
              {/* Navigation */}
              <div className="flex flex-wrap gap-4 md:gap-9 text-[14px] font-['inter'] text-[#000000] mb-8 md:mb-11 mt-2 md:mt-4">
                <a href="#" className="hover:text-[#234897]">Home</a>
                <a href="#" className="hover:text-[#234897]">About</a>
                <a href="#" className="hover:text-[#234897]">How it Works</a>
                <a href="#" className="hover:text-[#234897]">Services</a>
              </div>
              {/* Subscribe text */}
              <p className="text-[13px] text-[#8987A1] font-['inter'] text-left md:text-left w-full md:max-w-[310px] mb-6 leading-[1.6]">
                Subscribe to get the latest updates on finance, investments, <br className="hidden md:block" />and market insights.
              </p>
              {/* Input field */}
              <div className="relative w-full max-w-[310px] mb-8 md:mb-5 rounded-full p-[1px] bg-gradient-to-r from-black to-white">
                <div className="relative w-full h-full bg-white rounded-full">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full h-12 rounded-full pl-6 pr-[110px] text-[13px] outline-none font-['Manrope'] bg-transparent text-[#333333]"
                  />
                  <button className="absolute right-1 top-1 bottom-1 bg-[#00A859] text-white px-4 md:px-5 rounded-full text-[12px] md:text-[13px] font-semibold hover:bg-[#008f4c] transition-colors font-['Manrope'] z-10">
                    Get Listed
                  </button>
                </div>
              </div>
              {/* Social Icons */}
              <div className="flex gap-4 mb-5">
                <div className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm">
                  <img src={Instagram} className='w-6 h-6 rounded-full' />
                </div>
                <div className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm">
                  <img src={LinkedIn} className='w-6 h-6 rounded-full' />
                </div>
                <div className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm">
                  <img src={Youtube} className='w-5 h-5 rounded-full' />
                </div>
                <div className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center text-white cursor-pointer transition-colors shadow-sm">
                  <img src={Facebook} className='w-5 h-5 rounded-full' />
                </div>
                <div className="w-9 h-9 bg-[#234897] rounded-full flex items-center justify-center shadow-sm cursor-pointer">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <path d="M22 2L2.8 9.4c-1.3.5-1.3 1.3-.2 1.7l4.9 1.5 1.9 6c.2.7.1 1 .9 1l2.7-2.6 5.5 4.1c1 .6 1.7.3 2-.9L24 3.9C24.4 2.4 23.5 1.7 22 2z" />
                  </svg>
                </div>
              </div>
              {/* Links */}
              <div className="flex gap-3 text-[12px] text-[#000000] font-['Roboto'] font-medium">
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
              fontSize: '12px',
              fontWeight: 300,
              fontFamily: 'Roboto',
            }}
          >
            © Copyright 2026 - SwipeNGrow Private Limited. All Rights Reserved
          </span>
        </div>
      </div>
    </section>
  );
}


