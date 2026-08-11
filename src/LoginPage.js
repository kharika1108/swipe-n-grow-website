import React from 'react';
import { Link } from 'react-router-dom';
import clientsImg from './assets/Clients.png';
import LoginBackground from './LoginBackground';
import Navbar from './Navbar';
import Graph from './assets/Graph.png';
import SliceGraph from './assets/SliceGraph.png';


export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full bg-white font-sans overflow-hidden flex flex-col items-center justify-center">

      <LoginBackground />

      <Navbar />

      {/* ── Main Layout Wrapper ── */}
      <div className="relative w-full max-w-[1000px] flex justify-center items-center h-full z-10">

        {/* Center Content Wrapper (Form + Clients Image) */}
        <div className="flex flex-col items-center z-20">

          {/* ── Center: Form Card ── */}
          <div
            className="backdrop-blur-md flex flex-col items-center relative mt-5"
            style={{
              width: '400px',
              borderRadius: '24px',
              boxShadow: '0px 0px 0px rgba(0,0,0,0.04)',
              padding: '48px 48px',
              gap: '24px',
              boxSizing: 'border-box',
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
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <h2
                className="text-[28px] font-medium leading-none text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F]"
                style={{ fontFamily: "'Google Sans Flex'" }}
              >
                Welcome Back !
              </h2>
              <p
                className="text-[14px] font-semibold text-[#0F172A] font-['Google Sans Flex']"
                style={{ color: '#0F172A', fontFamily: "'Google Sans Flex', 'Inter', sans-serif" }}
              >
                Login to your account
              </p>
            </div>

            {/* Form */}
            <form className="flex flex-col w-full" style={{ gap: '16px' }}>
              {/* Email */}
              <div className="flex flex-col w-full" style={{ gap: '6px' }}>
                <label className="text-[11px] font-regular text-[#344054] font-['Poppins']">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1.5px solid #60A5FA',
                    fontSize: '12px',
                    color: '#1F2937',
                    background: '#fff',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Password */}
              <div className="flex flex-col w-full" style={{ gap: '6px' }}>
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-regular text-[#344054] font-['Poppins']">Password</label>
                  <a href="#" className="text-[11px] text-[#1570EF] font-medium hover:underline font-['Poppins']">Forgot ?</a>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter your password"
                    style={{
                      width: '100%',
                      padding: '10px 40px 10px 14px',
                      borderRadius: '10px',
                      border: '1px solid #D1D5DB',
                      fontSize: '12px',
                      color: '#98A2B3',
                      background: '#fff',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  <button type="button" className="absolute right-3 top-[8px] text-gray-400 hover:text-gray-600">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                style={{
                  width: '100%',
                  height: '40px',
                  background: '#1570EF',
                  color: '#fff',
                  fontWeight: '600',
                  fontSize: '13px',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: '8px',
                  fontFamily: 'Poppins',
                  font: 'Semibold',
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
            <img src={clientsImg} alt="Happy clients" className="h-[48px] w-auto object-contain" />
          </div>

        </div>

        {/* ── Floating Badge: Complete Control (Left) ── */}
        <div className="absolute top-[35%] -translate-y-1/2 left-[70px] flex items-center gap-4 w-max">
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
        <div className="absolute top-[55%] -translate-y-1/2 right-[90px] flex items-center gap-4 w-max">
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
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 w-full">
        {/* Legal Links */}
        <div className="text-[11px] font-light text-[#000000] flex gap-3 mt-2 font=['Roboto']">
          <a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-800 transition-colors">Terms & Conditions</a>
        </div>

        {/* Copyright */}
        <p className="text-[8.5px] text-[#020202] font-['Roboto'] font-light">
          © Copyright 2026 - SwipeNGrow Private Limited. All Right Reserved.
        </p>
      </div>

    </div>
  );
}

