import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import LoginBackground from './LoginBackground';
import WhyChooseSection from './WhyChooseSection';
import HowItWorksSection from './HowItWorksSection';
import OurInvestmentsSection from './OurInvestmentsSection';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-screen w-full bg-white font-sans overflow-hidden flex flex-col items-center pt-[100px]">
        <LoginBackground />
        <Navbar />

        {/* Main Content Wrapper */}
        <div className="relative z-10 flex flex-col items-center w-full px-16 h-full">

          {/* Hero Content Wrapper */}
          <div className="flex flex-col items-center justify-center flex-1 w-full">

            {/* Top Pill */}
            <div className="bg-[#F3F4F6] text-[#4B5563] text-[13px] font-medium px-5 py-2 rounded-full mb-6 font-['Poppins']">
              Smart Solutions for Wealth Building Growth
            </div>

            {/* Headline */}
            <h1 className="text-[52px] md:text-[64px] font-medium text-black text-center leading-[1.1] max-w-[900px] tracking-tight font-['Poppins']">
              Navigate Smart Investment Opportunities With Confidence
            </h1>

            {/* Subtitle */}
            <p className="text-[14px] text-gray-500 text-center max-w-[600px] mt-6 leading-relaxed font-['Manrope']">
              We provide structured investment solutions designed to help individuals achieve <br />
              their goals, whether you're starting small.
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-4 mt-10">
              <Link
                to="/plans"
                className="flex items-center gap-2 bg-[#043573]/90 text-white px-6 py-3 rounded-full text-[13px] font-semibold hover:bg-[#043573] transition-colors font-['Google Sans Flex']"
              >
                Explore Investment Plans
                <div className="bg-white/20 p-1 rounded-full flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
              <Link
                to="/signup"
                className="bg-black text-white px-8 py-3 rounded-full text-[13px] font-semibold hover:bg-gray-800 transition-colors font-['Google Sans Flex']"
              >
                Join Us Today
              </Link>
            </div>

          </div>

          {/* Bottom Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-6">

            {/* Card 1 */}
            <div
              className="relative rounded-[12px] p-6 flex flex-col justify-center"
              style={{ background: '#FFFFFF' }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1.5px',
                  background: 'linear-gradient(to bottom, #D1D5DB 0%, transparent 100%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div className="flex items-start gap-3 relative z-10">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '10px',
                    border: '1.6px solid #111827',
                    background: '#FFFFFF',
                    marginTop: '-2px',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#111827"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 20V10" />
                    <path d="M12 20V4" />
                    <path d="M6 20v-6" />
                  </svg>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[15px] font-medium text-black font-['Poppins']">Portfolio Tracking</span>
                  <span className="text-[42px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    24/7
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="relative rounded-[14px] p-6 flex flex-col justify-center"
              style={{ background: '#FFFFFF' }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1.5px',
                  background: 'linear-gradient(to bottom, #D1D5DB 0%, transparent 100%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div className="flex items-start gap-3 relative z-10">
                <div
                  className="shrink-0 relative"
                  style={{ width: '32px', height: '32px', marginTop: '-2px' }}
                >
                  <svg width="32" height="32" viewBox="0 0 38 38" fill="none" className="absolute inset-0">
                    <rect x="0.9" y="0.9" width="36.2" height="36.2" rx="13.1" fill="#FFFFFF" />
                    <path
                      d="M 22 0.9 
             L 14 0.9 
             A 13.1 13.1 0 0 0 0.9 14 
             L 0.9 24 
             A 13.1 13.1 0 0 0 14 37.1 
             L 24 37.1 
             A 13.1 13.1 0 0 0 37.1 24 
             L 37.1 16"
                      stroke="#111827"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="10,24 15,19 19,22 25,14"
                      stroke="#8592aeff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="32" cy="6" r="4" stroke="#111827" strokeWidth="1.8" fill="#FFFFFF" />
                  </svg>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[15px] font-medium text-black font-['Poppins']">Active Plans</span>
                  <span className="text-[42px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    12 Plans
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="relative rounded-[14px] p-6 flex flex-col justify-center"
              style={{ background: '#FFFFFF' }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1.5px',
                  background: 'linear-gradient(to bottom, #D1D5DB 0%, transparent 100%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div className="flex items-start gap-3 relative z-10">
                <div
                  className="shrink-0 relative flex items-center justify-center"
                  style={{ width: '32px', height: '32px', marginTop: '-2px' }}
                >
                  <svg width="32" height="32" viewBox="0 0 42 42" fill="none">
                    <rect
                      x="4" y="9"
                      width="34" height="24"
                      rx="7"
                      stroke="#111827"
                      strokeWidth="1.8"
                      fill="#FFFFFF"
                    />
                    <line
                      x1="10" y1="15"
                      x2="17" y2="15"
                      stroke="#111827"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M28 21a4 4 0 0 1 4-4h6v8h-6a4 4 0 0 1-4-4z"
                      stroke="#111827"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      fill="#FFFFFF"
                    />
                    <circle cx="31.5" cy="21" r="1.4" fill="#111827" />
                  </svg>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[15px] font-medium text-black font-['Poppins']">Average Return</span>
                  <span className="text-[42px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    9.2%
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div
              className="relative rounded-[14px] p-6 flex flex-col justify-center"
              style={{ background: '#FFFFFF' }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1.5px',
                  background: 'linear-gradient(to bottom, #D1D5DB 0%, transparent 100%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div className="flex items-start gap-3 relative z-10">
                <div
                  className="shrink-0 flex items-center justify-center"
                  style={{ width: '32px', height: '32px', marginTop: '-2px' }}
                >
                  <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                    <path
                      d="M42 28 V34 A8 8 0 0 1 34 42 H14 A8 8 0 0 1 6 34 V14 A8 8 0 0 1 14 6 H34 A8 8 0 0 1 42 14 V20"
                      stroke="#111827"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M14 25l7 7 15-17"
                      stroke="#111827"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[15px] font-medium text-black font-['Poppins']">Maintenance Fees</span>
                  <span className="text-[42px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    ₹0
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <WhyChooseSection />
      <HowItWorksSection />
      <OurInvestmentsSection />
    </>
  );
}
