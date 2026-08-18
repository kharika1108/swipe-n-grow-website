/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import clientsImg from './assets/Clients.png';
import LoginBackground from './LoginBackground';
import Navbar from './Navbar';
import SliceGraph from './assets/SliceGraph.png';
import { FiEye, FiEyeOff } from 'react-icons/fi';


export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    navigate('/otp');
  };

  return (
    <div className="relative min-h-screen w-full bg-white font-sans overflow-hidden flex flex-col items-center justify-center px-4">

      <LoginBackground />

      <Navbar />

      {/* ── Main Layout Wrapper ── */}
      <div className="relative w-full max-w-[1000px] flex justify-center items-center h-full z-10 mt-5">

        {/* Center Content Wrapper (Form + Clients Image) */}
        <div className="flex flex-col items-center z-20 w-full">

          {/* ── Center: Form Card ── */}
          <div
            className="backdrop-blur-md flex flex-col items-center relative w-full max-w-[400px] rounded-[24px] gap-6 box-border px-6 py-10 sm:px-12 sm:py-12"
            style={{
              boxShadow: '0px 0px 0px rgba(0,0,0,0.04)',
            }}
          >
            {/* Gradient Border */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '0.6px',
                background: 'linear-gradient(to bottom, #000000 0%, transparent 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            {/* Heading */}
            <div className="flex flex-col items-center gap-1.5 text-center">
              <h2
                className="text-2xl sm:text-[28px] font-medium leading-none text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F]"
                style={{ fontFamily: "'Google Sans Flex'" }}
              >
                Welcome Back !
              </h2>
              <p
                className="text-[13px] sm:text-[14px] font-semibold text-[#0F172A] font-['Google Sans Flex']"
                style={{ color: '#0F172A', fontFamily: "'Google Sans Flex', 'Inter', sans-serif" }}
              >
                Login to your account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLoginSubmit} className="flex flex-col w-full gap-4">
              {/* Email */}
              <div className="flex flex-col w-full gap-1.5">
                <label className="text-[11px] font-regular text-[#344054] font-['Poppins']">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full box-border rounded-[10px] border-[1.5px] border-[#60A5FA] px-3.5 py-2.5 text-xs text-[#1F2937] bg-white outline-none"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col w-full gap-1.5">
                <div className="flex justify-between items-center gap-2">
                  <label className="text-[11px] font-regular text-[#344054] font-['Poppins']">Password</label>
                  <a href="#" className="text-[11px] text-[#1570EF] font-medium hover:underline font-['Poppins'] shrink-0">Forgot ?</a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full box-border rounded-[10px] border border-[#D1D5DB] pl-3.5 pr-10 py-2.5 text-xs text-[#1F2937] placeholder-[#98A2B3] bg-white outline-none"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[8px] text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? (
                      <FiEyeOff className="w-[17px] h-[17px]" />
                    ) : (
                      <FiEye className="w-[17px] h-[17px]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full h-10 rounded-[10px] border-none cursor-pointer mt-2 text-white"
                style={{
                  background: '#1570EF',
                  fontWeight: '600',
                  fontSize: '13px',
                  fontFamily: 'Poppins',
                }}
              >
                Log in now
              </button>
            </form>

            {/* Sign Up */}
            <p className="text-[11px] text-[#98A2B3] text-center font-['Poppins']">
              Don't Have An Account ?{' '}
              <Link to="/signup" className="text-[#1570EF] font-regular hover:underline font-['Google Sans Flex']">Sign Up</Link>
            </p>
          </div>

          {/* Happy Clients (Outside Form) */}
          <div className="flex items-center justify-center mix-blend-multiply mt-4">
            <img src={clientsImg} alt="Happy clients" className="h-10 sm:h-12 w-auto object-contain" />
          </div>

        </div>

        {/* ── Floating Badge: Complete Control (Left) ── */}
        {/* Hidden below lg — fixed offsets only have room once the container is near its 1000px cap */}
        <div className="hidden xl:flex absolute top-[35%] -translate-y-1/2 left-[70px] xl:left-[70px] items-center gap-4 w-max max-w-[220px] xl:max-w-none">
          <div className="relative w-[40px] h-[40px] rounded-[14px] flex items-center justify-center shrink-0">
            {/* Gradient Border Mask */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '1px',
                background: 'linear-gradient(135deg, #FFFFFF 10%, #000000 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#043573" strokeWidth="1.5" className="relative z-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
              <text x="12" y="15.5" fontSize="8" fontWeight="bold" fill="#043573" stroke="none" textAnchor="middle" style={{ fontFamily: 'sans-serif' }}>24</text>
            </svg>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[13px] font-regular text-black font-['Poppins'] leading-none">Complete Control</p>
            <p
              style={{
                font: 'Poppins',
                fontWeight: 275,
                fontSize: '11px',
              }}
            >Withdraw or adjust your savings <br />anytime seamlessly</p>
          </div>
        </div>

        {/* ── Floating Badge: Smart Automation (Right) ── */}
        <div className="hidden xl:flex absolute top-[55%] -translate-y-1/2 right-[90px] items-center gap-4 w-max max-w-[220px] xl:max-w-none">
          <div className="relative w-[40px] h-[40px] rounded-[14px] flex items-center justify-center shrink-0">
            {/* Gradient Border Mask */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '1px',
                background: 'linear-gradient(135deg, #FFFFFF 29%, #000000 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            <img src={SliceGraph} alt="Smart Automation" className="relative z-10 w-[20px] h-[20px] object-contain" />

          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[13px] font-regular text-black font-['Poppins'] leading-none">Smart Automation</p>
            <p style={{
              font: 'Poppins',
              fontWeight: 275,
              fontSize: '11px',
            }}>Save & invest your spare <br /> change automatically</p>
          </div>
        </div>

      </div>

      {/* ── Footer Elements ── */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 sm:gap-4 z-10 w-full px-4">
        {/* Legal Links */}
        <div className="text-[11px] font-light text-[#000000] flex flex-wrap justify-center gap-3 mt-2">
          <a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-800 transition-colors">Terms &amp; Conditions</a>
        </div>

        {/* Copyright */}
        <p className="text-center" style={{ fontFamily: 'Roboto', fontSize: '9px', color: '#000000' }}>
          © Copyright 2026 - SwipeNGrow Private Limited. All Right Reserved.
        </p>
      </div>

    </div>
  );
}