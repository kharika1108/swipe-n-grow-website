import React from 'react';
import shield from "./assets/shield.png";

export default function HowItWorksSection() {
  return (
    <section className="w-full px-16 flex flex-col items-center font-['Poppins'] relative overflow-hidden">

      <div className="w-full max-w-[1400px] flex flex-col items-center relative">

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 bg-[#F3F4F6] text-[#000000] text-[12px] font-medium px-4 py-2 rounded-full mb-16 shadow-sm border border-white/50 font-['Poppins']">
          <div className="w-4 h-4 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#000000">
              <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4z" />
            </svg>
          </div>
          HOW ITS WORKS
        </div>

        {/* Steps Container — full-width staggered layout */}
        <div className="relative w-full" style={{ height: '340px' }}>

          {/* Step 1 */}
          <div className="absolute top-0 left-0">
            <div className="relative bg-white rounded-l-full rounded-r-full pl-6 pr-10 py-2 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1px',
                  background: 'linear-gradient(to right, #A0ABC0 0%, rgba(255,255,255,0) 85%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <span className="text-[52px] font-black bg-gradient-to-b from-[#4A72D6] to-[#1E3A8A] text-transparent bg-clip-text leading-[0.8] tracking-tighter relative z-10">01</span>
              <h3 className="text-[20px] font-medium text-black whitespace-nowrap relative z-10 font-['Poppins']">Register and Get Started</h3>
              <img src={shield} alt="Shield" className="w-6 h-6" />
            </div>
            <p
              className="text-[14px] font-['Manrope'] mt-4 leading-[1.6] max-w-[300px] ml-4 bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(120deg, #111827 0%, #111827 35%, #9CA3AF 70%, #D1D5DB 100%)',
              }}
            >
              This process ensures that every user can <br /> begin easily and start their journey with<br />simple steps and guided onboarding <br />support.
            </p>
          </div>

          {/* Step 2 */}
          <div className="absolute" style={{ top: '80px', left: '320px' }}>
            <div className="relative bg-white rounded-l-full rounded-r-full pl-6 pr-10 py-2 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1px',
                  background: 'linear-gradient(to right, #A0ABC0 0%, rgba(255,255,255,0) 85%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <span className="text-[52px] font-black bg-gradient-to-b from-[#4A72D6] to-[#1E3A8A] text-transparent bg-clip-text leading-[0.8] tracking-tighter relative z-10">02</span>
              <h3 className="text-[20px] font-medium text-black whitespace-nowrap relative z-10 font-['Poppins']">Choose Your Investment Plan</h3>
              <div className="w-6 h-6 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0 relative z-10">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H10M17 7V14" />
                </svg>
              </div>
            </div>
            <p className="text-[14px] text-gray-800 font-['Manrope'] mt-4 leading-[1.6] max-w-[300px] ml-4">
              We provide multiple options designed for <br />different goals, allowing users to select plans <br />based on their investment capacity and <br />preferences.
            </p>
          </div>

          {/* Step 3 */}
          <div className="absolute" style={{ top: '160px', left: '680px' }}>
            <div className="relative bg-white rounded-l-full rounded-r-full pl-6 pr-10 py-2 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 'inherit',
                  padding: '1px',
                  background: 'linear-gradient(to right, #A0ABC0 0%, rgba(255,255,255,0) 85%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <span className="text-[52px] font-black bg-gradient-to-b from-[#4A72D6] to-[#1E3A8A] text-transparent bg-clip-text leading-[0.8] tracking-tighter relative z-10">03</span>
              <h3 className="text-[20px] font-medium text-black whitespace-nowrap relative z-10 font-['Poppins']">Track and Grow Your Returns</h3>
              <div className="w-8 h-8 shrink-0 relative z-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" fill="#E4F0D0" />
                  <path d="M40 30 C40 25, 60 25, 60 30 L65 70 C65 80, 35 80, 35 70 Z" fill="#84CC16" />
                  <text x="50" y="58" fontSize="24" textAnchor="middle" fill="white" fontWeight="bold" fontFamily="sans-serif">$</text>
                </svg>
              </div>
            </div>
            <p
              className="text-[14px] font-['Manrope'] mt-4 leading-[1.6] max-w-[300px] ml-4 bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(120deg, #111827 0%, #111827 35%, #9CA3AF 70%, #D1D5DB 100%)',
              }}
            >
              This process ensures that every user can begin <br />easily and start their journey with simple steps <br />and guided onboarding support.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}