import React from 'react';
import Logo from "./assets/SwipeLogo1.png";
import Client from "./assets/Clients.jpeg";
import ShieldIcon from "./assets/greenshield.png";

export default function WhyChooseSection() {
  return (
    <section className="w-full px-16 py-20 flex flex-col items-start relative z-20 bg-white">

      {/* Top Badge */}
      <div className="flex items-center gap-2 bg-[#F3F4F6] text-[#000000] text-[12px] font-semibold px-4 py-2 rounded-full font-['Poppins']">

        <img src={ShieldIcon} alt="Shield Icon" className="w-4 h-4 object-contain" />

        WHY CHOOSE SWIPENGROW
      </div>

      {/* Heading */}
      <h2 className="text-[34px] md:text-[44px] font-medium text-black mt-6 leading-[1.2] max-w-[800px] font-['Poppins'] tracking-tight">
        For Investors Seeking Secure, Transparent, And <span className="text-[#00A651]">Consistent Growth.</span>
      </h2>

      {/* Main Content Area */}
      <div className="w-full flex items-center justify-between mt-12 gap-0 relative">

        {/* Left Grid (Cards) */}
        <div className="w-[700px] grid grid-cols-2 gap-1 relative shrink-0">

          {/* Card 1: Top Left */}
          <div className="relative bg-[#284895] text-white rounded-[18px] p-8 h-[220px] flex flex-col justify-center">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '1.5px',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.4) 0%, transparent 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            <h3 className="text-[20px] font-medium font-['Poppins'] leading-snug relative z-10">
              Low Investment Entry for<br />Everyone
            </h3>
            <p className="text-[13px] text-white/80 mt-3 leading-relaxed font-['Manrope'] pr-4 relative z-10">
              Start your investment journey with a minimal amount, making it accessible for beginners and suitable for users looking to grow gradually over time.
            </p>
          </div>

          {/* Card 2: Top Right */}
          <div className="relative bg-[#F8F9FA] rounded-[18px] p-8 h-[220px] flex flex-col justify-center text-right">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '1.5px',
                background: 'radial-gradient(circle at bottom left, #00A651 0%, #00A651 80px, #E5E7EB 200px, #E5E7EB 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            <h3 className="text-[20px] font-medium text-[#00A651] font-['Poppins'] leading-snug relative z-10">
              Diversified Investment Strategy<br />Model
            </h3>
            <p className="text-[13px] text-gray-500 mt-3 leading-relaxed font-['Manrope'] pl-4 relative z-10">
              We allocate investments across different sectors to balance risk and create a structured approach that supports consistent performance over time.
            </p>
          </div>

          {/* Card 3: Bottom Left */}
          <div className="relative bg-[#F8F9FA] rounded-[18px] p-8 h-[220px] flex flex-col justify-center">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '1.5px',
                background: 'radial-gradient(circle at top right, #00A651 0%, #00A651 80px, #E5E7EB 200px, #E5E7EB 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            <h3 className="text-[20px] font-medium text-[#00A651] font-['Poppins'] leading-snug relative z-10">
              Flexible Investment Plans<br />Options
            </h3>
            <p className="text-[13px] text-gray-500 mt-3 leading-relaxed font-['Manrope'] pr-4 relative z-10">
              Choose from multiple plans designed to match different goals, allowing users to invest comfortably based on their capacity and preferences.
            </p>
          </div>

          {/* Card 4: Bottom Right */}
          <div className="relative bg-[#F8F9FA] rounded-[18px] p-8 h-[220px] flex flex-col justify-center text-right">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: 'inherit',
                padding: '1.5px',
                background: 'radial-gradient(circle at top left, #284895 0%, #284895 80px, #E5E7EB 200px, #E5E7EB 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
            <h3 className="text-[20px] font-medium text-[#00A651] font-['Poppins'] leading-snug relative z-10">
              Easy Withdrawal and<br />Smooth Process
            </h3>
            <p className="text-[13px] text-gray-500 mt-3 leading-relaxed font-['Manrope'] pl-4 relative z-10">
              Withdraw your funds after completion with a simple process designed to ensure a smooth and hassle-free experience for all users.
            </p>
          </div>

          {/* Central Logo Overlay (Masks straight corners and simulates concave inward curves) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] bg-white rounded-full flex items-center justify-center">

            {/* Corner curve borders aligned for gap-1 (4px) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 140 140" fill="none">
              {/* Top-Left arc (Blue) */}
              <path d="M 1.5 68 A 68.5 68.5 0 0 1 68 1.5" stroke="#284895" strokeWidth="1.5" strokeLinecap="round" />
              {/* Top-Right arc (Green) */}
              <path d="M 72 1.5 A 68.5 68.5 0 0 1 138.5 68" stroke="#00A651" strokeWidth="1.5" strokeLinecap="round" />
              {/* Bottom-Right arc (Blue) */}
              <path d="M 138.5 72 A 68.5 68.5 0 0 1 72 138.5" stroke="#284895" strokeWidth="1.5" strokeLinecap="round" />
              {/* Bottom-Left arc (Green) */}
              <path d="M 68 138.5 A 68.5 68.5 0 0 1 1.5 72" stroke="#00A651" strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            <img src={Logo} alt="SwipeNGrow Logo" className="w-[70px] h-auto object-contain relative z-10" />
          </div>

        </div>

        {/* Right Section (SVG and Widgets grouped so they always touch) */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Connecting Dotted Lines */}
          <div className="w-[180px] h-[300px] shrink-0 relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 180 300" fill="none">
              {/* Multiple origin points on the LEFT, all converging to a single point on the RIGHT */}
              <path d="M 0 40  C 60 40,  120 130, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
              <path d="M 0 90  C 60 90,  120 130, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
              <path d="M 0 150 C 80 150, 130 150, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
              <path d="M 0 210 C 60 210, 120 170, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
              <path d="M 0 260 C 60 260, 120 170, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
            </svg>
          </div>

          {/* Right Info Widgets */}
          <div className="w-[300px] h-[300px] shrink-0 relative">

            {/* Widget 1 */}
            <div className="absolute top-[30px] left-0 flex items-center gap-4 w-full z-10">
              <div className="relative w-[42px] h-[42px] bg-white rounded-[16px] flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: 'inherit',
                    padding: '1px',
                    background: 'linear-gradient(to bottom, #FFFFFF 0%, #000000 100%)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                  }}
                />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="relative z-10">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#00A651" />
                  <path d="M9 12l2 2 4-4" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col mt-1">
                <span className="text-[15px] font-medium text-black font-['Poppins']">Secure & Trusted</span>
                <span className="text-[12px] text-gray-500 mt-0.5 font-['Manrope']">Bank-level security for peace of mind</span>
              </div>
            </div>

            {/* Widget 2 - Exactly centered at Y=150 to meet the SVG arrows */}
            <div className="absolute top-[129px] left-0 flex items-center gap-4 w-full z-10">
              <div className="relative w-[42px] h-[42px] bg-white rounded-[16px] flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: 'inherit',
                    padding: '1px',
                    background: 'linear-gradient(to bottom, #FFFFFF 0%, #000000 100%)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                  }}
                />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="relative z-10">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#F59E0B" stroke="#F59E0B" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col mt-1">
                <span className="text-[15px] font-medium text-black font-['Poppins']">Fast & Easy</span>
                <span className="text-[12px] text-gray-500 mt-0.5 font-['Manrope']">Invest, track & grow effortlessly</span>
              </div>
            </div>

            {/* Widget 3 (Pill) */}
            <div className="absolute top-[220px] left-0 flex items-center justify-center mix-blend-multiply">
              <img src={Client} alt="Happy clients" className="h-[48px] w-auto object-contain" />
            </div>

          </div>
        </div>


      </div>
    </section>
  );
}
