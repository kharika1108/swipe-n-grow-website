import React from 'react';
import { Link } from 'react-router-dom';
import Logo from "./assets/SwipeLogo1.png";
import ShieldIcon from "./assets/greenshield.png";
import shield from "./assets/shield.png";
import investment1 from './assets/portfolio-1.png';
import investment2 from './assets/portfolio-2.png';
import investment3 from './assets/portfolio-3.png';
import investment4 from './assets/portfolio-4.png';
import vector from './assets/Vector.png';
import vector1 from './assets/Vector 1.png';
import vector2 from './assets/Vector 2.png';
import vector3 from './assets/Vector 3.png';
import Activity from './assets/Activity.png';
import Shield from "./assets/blackshield.png";
import client1 from './assets/indian_avatar_1_1786188562991.png';
import client2 from './assets/indian_avatar_2_1786188573587.png';
import client3 from './assets/indian_avatar_3_1786188585960.png';
import client4 from './assets/indian_avatar_4_1786188598608.png';
import client5 from './assets/indian_avatar_5_1786188629432.png';
import client6 from './assets/indian_avatar_6_1786189445311.png';
import client7 from './assets/indian_avatar_7_1786189457262.png';
import client8 from './assets/indian_avatar_8_1786189467907.png';
import client9 from './assets/indian_avatar_9_1786189479716.png';
import client10 from './assets/indian_avatar_10_1786189495983.png';
import client11 from './assets/indian_avatar_11_1786189508341.png';
import client12 from './assets/indian_avatar_12_1786189519450.png';
import teluguAvatar1 from './assets/telugu_avatar_1_1786189904311.png';
import Cotation from "./assets/cotation.png";
import b1 from './assets/b1.png';
import b2 from './assets/b2.png';
import b3 from './assets/b3.png';
import b4 from './assets/b4.png';
import LoginBackground from './LoginBackground';
import Footer from './Footer';
import Navbar from './Navbar';


const HistoryGraphic = ({ isSquare, className, avatars }) => (
  <div className={`flex items-center w-[217px] h-[91px] max-w-none ${className}`}>
    <div className="flex -space-x-2 z-10">
      <img className={`w-9 h-9 object-cover border-2 border-[#FAFAFA] shadow-sm ${isSquare ? 'rounded-[8px]' : 'rounded-full'}`} src={avatars[0]} alt="Team" />
      <img className={`w-9 h-9 object-cover border-2 border-[#FAFAFA] shadow-sm ${isSquare ? 'rounded-[8px]' : 'rounded-full'}`} src={avatars[1]} alt="Team" />
      <img className={`w-9 h-9 object-cover border-2 border-[#FAFAFA] shadow-sm ${isSquare ? 'rounded-[8px]' : 'rounded-full'}`} src={avatars[2]} alt="Team" />
    </div>
    <div className="flex-1 h-[1px] bg-gray-300 relative ml-3">
      <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-gray-400 text-[18px] font-light leading-none">+</div>
    </div>
  </div>
);

const MobileHistoryGraphic = ({ isSquare, avatars }) => (
  <div className="flex items-center h-[34px] mt-4">
    <div className="flex -space-x-2 z-10">
      <img className={`w-8 h-8 object-cover border-2 border-[#FAFAFA] shadow-sm ${isSquare ? 'rounded-[8px]' : 'rounded-full'}`} src={avatars[0]} alt="Team" />
      <img className={`w-8 h-8 object-cover border-2 border-[#FAFAFA] shadow-sm ${isSquare ? 'rounded-[8px]' : 'rounded-full'}`} src={avatars[1]} alt="Team" />
      <img className={`w-8 h-8 object-cover border-2 border-[#FAFAFA] shadow-sm ${isSquare ? 'rounded-[8px]' : 'rounded-full'}`} src={avatars[2]} alt="Team" />
    </div>
    <div className="w-[100px] h-[1px] bg-gray-300 relative ml-3">
      <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-gray-400 text-[18px] font-light leading-none">+</div>
    </div>
  </div>
);

function WhyChooseSection() {
  return (
    <section className="w-full px-6 md:px-16 py-12 md:py-20 flex flex-col items-start relative z-20">
      {/* Right Side Green Glow */}
      <div
        className="absolute top-[100%] right-[-20%] w-[340px] h-[400px] bg-[#00A651] rounded-full blur-[140px] opacity-40 pointer-events-none z-0"
        style={{ transform: 'translateY(-50%)' }}
      />
      {/* Top Badge */}
      <div className="flex items-center gap-2 bg-[#D9D9D95E] text-[#000000] text-[12px] font-light px-4 py-2 rounded-full font-['Poppins']">
        <img src={ShieldIcon} alt="Shield Icon" className="w-4 h-4 object-contain" />
        WHY CHOOSE SWIPENGROW
      </div>
      {/* Heading */}
      <h2 className="text-[24px] sm:text-[28px] md:text-[34px] lg:text-[36px] xl:text-[40px] 2xl:text-[40px] font-medium text-black mt-6 leading-[1.2] max-w-[800px] font-['Poppins'] tracking-tight">
        For Investors Seeking Secure, Transparent, And <span className="text-[#00A651]">Consistent Growth.</span>
      </h2>
      {/* Main Content Area */}
      <div className="w-full flex flex-col lg:flex-row items-center justify-between mt-12 relative">
        <div className="w-full lg:w-[500px] xl:w-[700px] grid grid-cols-2 gap-1 relative shrink-0">
          {/* Card 1: Top Left */}
          <div className="relative h-[160px] sm:h-auto sm:aspect-[350/220] rounded-tl-xl sm:rounded-none overflow-hidden">
            <img src={b1} alt="Low Investment Entry background" className="absolute inset-0 w-full h-full object-fill" />
            <div className="absolute inset-0 p-3 sm:p-5 md:p-8 lg:p-4 xl:p-8 flex flex-col justify-center">
              <h3 className="text-[11px] sm:text-[14px] md:text-[20px] lg:text-[15px] xl:text-[20px] font-medium font-['Poppins'] leading-snug text-white">
                Low Investment Entry for<br />Everyone
              </h3>
              <p className="text-[8px] sm:text-[10px] md:text-[13px] lg:text-[10px] xl:text-[13px] text-[#C6C6C6] mt-1 sm:mt-2 md:mt-3 lg:mt-1 xl:mt-3 leading-relaxed font-['Poppins'] font-light pr-4 sm:pr-6 md:pr-8 lg:pr-4 xl:pr-8">
                Start your investment journey with a minimal amount, making it accessible for beginners.
              </p>
            </div>
          </div>
          {/* Card 2: Top Right */}
          <div className="relative h-[160px] sm:h-auto sm:aspect-[350/220] rounded-tr-xl sm:rounded-none overflow-hidden">
            <img src={b2} alt="Diversified Investment Strategy background" className="absolute inset-0 w-full h-full object-fill" />
            <div className="absolute inset-0 p-3 sm:p-5 md:p-8 lg:p-4 xl:p-8 flex flex-col justify-center text-right">
              <h3 className="text-[11px] sm:text-[14px] md:text-[20px] lg:text-[15px] xl:text-[20px] font-medium text-transparent bg-clip-text bg-gradient-to-br from-[#00A651] to-[#00401F]  font-['Poppins'] leading-snug">
                Diversified Investment Strategy Model
              </h3>
              <p className="text-[8px] sm:text-[10px] md:text-[13px] lg:text-[10px] xl:text-[13px] text-[#000000] mt-1 sm:mt-2 md:mt-3 lg:mt-1 xl:mt-3 leading-relaxed font-['Poppins'] pl-4 sm:pl-6 md:pl-8 lg:pl-4 xl:pl-8 font-regular">
                We allocate investments across different sectors to balance risk and create a structured approach.
              </p>
            </div>
          </div>
          {/* Card 3: Bottom Left */}
          <div className="relative h-[160px] sm:h-auto sm:aspect-[350/220] rounded-bl-xl sm:rounded-none overflow-hidden">
            <img src={b3} alt="Flexible Investment Plans background" className="absolute inset-0 w-full h-full object-fill" />
            <div className="absolute inset-0 p-3 sm:p-5 md:p-8 lg:p-4 xl:p-8 flex flex-col justify-center">
              <h3 className="text-[11px] sm:text-[14px] md:text-[20px] lg:text-[15px] xl:text-[20px] font-medium text-transparent bg-clip-text bg-gradient-to-br from-[#00A651] to-[#00401F]  font-['Poppins'] leading-snug lg:pr-8 xl:pr-0">
                Flexible Investment<br />Plans Options
              </h3>
              <p className="text-[8px] sm:text-[10px] md:text-[13px] lg:text-[10px] xl:text-[13px] text-[#000000] mt-1 sm:mt-2 md:mt-3 lg:mt-1 xl:mt-3 leading-relaxed font-['Poppins'] font-regular pr-4 sm:pr-6 md:pr-8 lg:pr-4 xl:pr-8">
                Choose from multiple plans designed to match different goals, allowing users to invest comfortably.
              </p>
            </div>
          </div>
          {/* Card 4: Bottom Right */}
          <div className="relative h-[160px] sm:h-auto sm:aspect-[350/220] rounded-br-xl sm:rounded-none overflow-hidden">
            <img src={b4} alt="Easy Withdrawal background" className="absolute inset-0 w-full h-full object-fill" />
            <div className="absolute inset-0 p-3 sm:p-5 md:p-8 lg:p-4 xl:p-8 flex flex-col justify-center text-right">
              <h3 className="text-[11px] sm:text-[14px] md:text-[20px] lg:text-[15px] xl:text-[20px] font-medium text-transparent bg-clip-text bg-gradient-to-br from-[#00A651] to-[#00401F]  font-['Poppins'] leading-snug">
                Easy Withdrawal and<br /> Smooth Process
              </h3>
              <p className="text-[8px] sm:text-[10px] md:text-[13px] lg:text-[10px] xl:text-[13px] text-[#000000] mt-1 sm:mt-2 md:mt-3 lg:mt-1 xl:mt-3 leading-relaxed font-['Poppins'] font-regular pl-4 sm:pl-6 md:pl-8 lg:pl-4 xl:pl-8">
                Withdraw your funds after completion with a simple process designed to ensure a smooth experience.
              </p>
            </div>
          </div>
          {/* Central Logo Overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-20">
            <img
              src={Logo}
              alt="SwipeNGrow Logo"
              className="w-[50px] sm:w-[70px] md:w-[100px] lg:w-[80px] xl:w-[100px] h-auto object-contain relative z-10"
            />
          </div>
        </div>

        {/* Connecting Dotted Lines - Desktop (Stretches with flex-1) */}
        <div className="hidden lg:block flex-1 h-[300px] min-w-[40px] xl:min-w-[80px] relative z-0">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 180 300" fill="none" preserveAspectRatio="none">
            <path d="M 0 40  C 60 40,  120 130, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
            <path d="M 0 90  C 60 90,  120 130, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
            <path d="M 0 150 C 80 150, 130 150, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
            <path d="M 0 210 C 60 210, 120 170, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
            <path d="M 0 260 C 60 260, 120 170, 180 150" stroke="#181717" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Connecting Dotted Lines - Mobile */}
        <div className="flex lg:hidden w-[2px] h-[60px] shrink-0 relative justify-center items-center">
          <svg className="w-[100px] h-full" viewBox="0 0 100 60" fill="none" preserveAspectRatio="none">
            <path d="M 50 0 L 50 60" stroke="#181717" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Right Info Widgets */}
        <div className="w-full sm:w-[300px] h-auto lg:h-[300px] shrink-0 relative flex flex-col gap-6 lg:gap-0 mt-8 lg:mt-0">
          {/* Widget 1 */}
          <div className="lg:absolute lg:top-[30px] lg:left-0 flex items-center gap-4 w-full z-10">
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
              <span className="text-[15px] font-regular text-black font-['Poppins']">Secure & Trusted</span>
              <span className="text-[12px] text-gray-500 mt-0.5 font-['Poppins']">Bank-level security for <br />peace of mind</span>
            </div>
          </div>
          {/* Widget 2 - Exactly centered at Y=150 to meet the SVG arrows */}
          <div className="lg:absolute lg:top-[129px] lg:left-0 flex items-center gap-4 w-full z-10">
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
              <span className="text-[15px] font-regular text-black font-['Poppins']">Fast & Easy</span>
              <span className="text-[12px] text-gray-500 mt-0.5 font-['Poppins']">Invest, track & grow effortlessly</span>
            </div>
          </div>
          {/* Widget 3 (Pill) */}
          <div className="lg:absolute lg:top-[220px] lg:left-0 flex items-center justify-start lg:justify-center gap-4 bg-[#f8f9fa] rounded-full px-5 py-2.5 shadow-sm border border-gray-100 w-max z-10">
            <div className="flex -space-x-3">
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src={client1} alt="Client 1" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src={client2} alt="Client 2" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src={client3} alt="Client 3" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src={client4} alt="Client 4" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src={client5} alt="Client 5" />
            </div>
            <div className="flex flex-col">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} width="12" height="12" viewBox="0 0 24 24" fill="#ff5a36" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                ))}
              </div>
              <span className="text-[11px] text-gray-500 font-['Poppins']">115+ happy clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full px-6 md:px-16 py-10 flex flex-col items-center font-['Poppins'] relative z-10">
      {/* Left Side Blue Glow */}
      <div
        className="absolute top-[90%] left-[-20%] w-[400px] h-[300px] bg-[#23489F] rounded-full blur-[140px] opacity-30 pointer-events-none z-0"
        style={{ transform: 'translateY(-50%)' }}
      />
      <div className="w-full max-w-[1400px] flex flex-col items-center relative z-10">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 bg-[#D9D9D95E] text-[#000000] text-[12px] font-light px-4 py-2 rounded-full mb-16 shadow-sm border border-white/50 font-['Poppins']">
          <div className="w-4 h-4 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#000000">
              <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4z" />
            </svg>
          </div>
          HOW ITS WORKS
        </div>
        {/* Steps Container — full-width staggered layout */}
        <div className="relative w-full flex flex-col gap-8 lg:gap-0 lg:min-h-[340px]">
          {/* Step 1 */}
          <div className="relative lg:absolute lg:top-0 lg:left-0 flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-auto">
            <div className="relative bg-white rounded-[40px] px-4 sm:pl-6 sm:pr-10 py-2 flex items-center justify-center gap-3 sm:gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] w-[95%] sm:w-max mx-auto lg:mx-0">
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
              <span className="text-[36px] sm:text-[40px] md:text-[46px] lg:text-[52px] xl:text-[60px] 2xl:text-[60px] font-black bg-gradient-to-b from-[#F4F4F4] to-[#FFFFFF] text-[#23489F] bg-clip-text leading-[0.8] tracking-tighter relative z-10 shrink-0">01</span>
              <h3 className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[22px] font-medium text-black sm:whitespace-nowrap text-left leading-tight relative z-10 font-['Poppins']">Register and Get Started</h3>
              <img src={shield} alt="Shield" className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
            </div>
            <p
              className="text-[12px] sm:text-[13px] md:text-[12px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px] font-['Poppins'] mt-4 leading-[1.6] max-w-[300px] lg:ml-4 bg-clip-text text-[#000000]"
            >
              This process ensures that every user can begin easily and start their journey with simple steps and guided onboarding support.
            </p>
          </div>
          {/* Step 2 */}
          <div className="relative lg:absolute lg:top-[80px] lg:left-[30%] xl:left-[33%] flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-auto">
            <div className="relative bg-white rounded-[40px] px-4 sm:pl-6 sm:pr-10 py-2 flex items-center justify-center gap-3 sm:gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] w-[95%] sm:w-max mx-auto lg:mx-0">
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
              <span className="text-[36px] sm:text-[40px] md:text-[46px] lg:text-[52px] xl:text-[60px] 2xl:text-[60px] font-black bg-gradient-to-b from-[#F4F4F4] to-[#FFFFFF] text-[#23489F] bg-clip-text leading-[0.8] tracking-tighter relative z-10 shrink-0">02</span>
              <h3 className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[22px] font-medium text-black sm:whitespace-nowrap text-left leading-tight relative z-10 font-['Poppins']">Choose Your Investment Plan</h3>
              <div className="w-5 h-5 md:w-6 md:h-6 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0 relative z-10">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H10M17 7V14" />
                </svg>
              </div>
            </div>
            <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px] text-gray-800 font-['Poppins'] mt-4 leading-[1.6] max-w-[300px] lg:ml-4">
              We provide multiple options designed for different goals, allowing users to select plans based on their investment capacity and preferences.
            </p>
          </div>
          {/* Step 3 */}
          <div className="relative lg:absolute lg:top-[160px] lg:left-[55%] xl:left-[66%] flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-auto">
            <div className="relative bg-white rounded-[40px] px-4 sm:pl-6 sm:pr-10 py-2 flex items-center justify-center gap-3 sm:gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] w-[95%] sm:w-max mx-auto lg:mx-0">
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
              <span className="text-[36px] sm:text-[40px] md:text-[46px] lg:text-[52px] xl:text-[60px] 2xl:text-[60px] font-black bg-gradient-to-b from-[#F4F4F4] to-[#FFFFFF] text-[#23489F] bg-clip-text leading-[0.8] tracking-tighter relative z-10 shrink-0">03</span>
              <h3 className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[22px] font-medium text-black sm:whitespace-nowrap text-left leading-tight relative z-10 font-['Poppins']">Track and Grow Your Returns</h3>
              <div className="w-6 h-6 md:w-8 md:h-8 shrink-0 relative z-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" fill="#E4F0D0" />
                  <path d="M40 30 C40 25, 60 25, 60 30 L65 70 C65 80, 35 80, 35 70 Z" fill="#84CC16" />
                  <text x="50" y="58" fontSize="24" textAnchor="middle" fill="white" fontWeight="bold" fontFamily="sans-serif">$</text>
                </svg>
              </div>
            </div>
            <p
              className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px] font-['Poppins'] mt-4 leading-[1.6] max-w-[400px] lg:ml-4 bg-clip-text text-[#000000]"
            >
              This process ensures that every user can begin easily and start their journey with simple steps and guided onboarding support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function OurInvestmentsSection() {
  const cards = [
    {
      title: "Automobile\nIndustry Growth",
      desc: "Capturing transformational opportunities in India's booming automobile industry across ancillaries.",
      img: investment4
    },
    {
      title: "Real Estate\nInvestments",
      desc: "Strategically curated portfolio delivering consistent long-term returns premium property investments.",
      img: investment3
    },
    {
      title: "IT Sector\nInvestments",
      desc: "Capturing long-term value across IT services, SaaS, fintech, and deep-tech startups in the digital economy.",
      img: investment1
    },
    {
      title: "EV Sector\nGrowth",
      desc: "Capturing transformational opportunities in India's booming EV industry across infrastructure.",
      img: investment2
    }
  ];
  const testimonialsData = [
    {
      name: "Ram Reddy",
      role: "Working Professional",
      text: "What I liked most about SwipeNGrow is the flexibility in plans and the easy onboarding process. It made investing simple for someone like me who is just getting started.",
      img: teluguAvatar1
    },
    {
      name: "Kabir Mehta",
      role: "Entrepreneur",
      text: "The dashboard is very user-friendly and gives proper updates on my investments. SwipeNGrow made the entire process simple and easy to understand for beginners.",
      img: client8
    },
    {
      name: "Vikram Malhotra",
      role: "Small Business Owner",
      text: "SwipeNGrow helped me start my investment journey with confidence. The platform is simple to use, and the plans are flexible. As a small business owner, balancing risks is my top priority.",
      img: client10
    },
    {
      name: "Rahul Sharma",
      role: "Happy Client",
      text: "SwipeNGrow makes growing savings smooth, clear, and easy to follow step-by-step. Before finding this platform, I found traditional investing quite overwhelming. Now, I feel empowered.",
      img: client12
    },
    {
      name: "Rohan Gupta",
      role: "Digital Marketer",
      text: "Investing used to be intimidating. SwipeNGrow changed that with their friendly app and clear guidance. I can't recommend them enough! The intuitive interface, combined with deeply researched.",
      img: client6
    }
  ];
  return (
    <>
      <section className="w-full flex flex-col items-center font-['Poppins'] relative overflow-hidden py-10">
        {/* Background Soft Glows */}
        <div className="absolute top-[0%] left-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-70 pointer-events-none" />
        <div className="max-w-[1400px] w-full px-6 lg:px-16 md:px-6 flex flex-col items-start relative z-10">
          {/* Header Section */}
          <div className="w-full flex justify-between items-end mb-10">
            <div className="flex flex-col items-start">
              {/* Top Badge */}
              <div className="inline-flex items-center gap-1 bg-[#F3F4F6] text-[#000000] text-[12px] font-medium px-4 py-2 rounded-full mb-6 shadow-sm border border-white/50">
                <div className="w-6 h-6 flex items-center justify-center rounded-md overflow-hidden p-1 bg-white">
                  <img src={Activity} alt="Activity" className="w-full h-full object-contain" />
                </div>
                <span className="font-['Poppins'] text-[12px] font-light text-[#000000]">
                  Our Investments
                </span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] md:text-[38px] lg:text-[44px] xl:text-[48px] 2xl:text-[48px] font-medium text-black leading-[1.2] tracking-tight font-['Poppins']">
                Diverse Investment Options
                for <span className="text-[#234897] font-['Poppins'] text-[28px] sm:text-[34px] md:text-[38px] lg:text-[44px] xl:text-[48px] 2xl:text-[48px] font-medium">Consistent Growth</span>
              </h2>
            </div>
            {/* Decorative Chevrons */}
            <div className="hidden md:block relative w-[380px] h-[110px] mr-12">
              <img src={vector1} alt="Chevron" className="absolute top-0 -left-[0px] h-full object-contain opacity-120 z-40" />
              <img src={vector2} alt="Chevron" className="absolute top-0 left-[70px] h-full object-contain opacity-90 z-30" />
              <img src={vector3} alt="Chevron" className="absolute top-0 left-[140px] h-full object-contain opacity-60 z-20" />
              <img src={vector} alt="Chevron" className="absolute top-0 left-[210px] h-full object-contain opacity-30 z-10" />
            </div>
          </div>
          {/* Cards Row Container */}
          <div className="w-full mt-4 md:mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
              {cards.map((card, idx) => {
                const isClickable = idx === 0 || idx === 1 || idx === 2 || idx === 3;
                const CardWrapper = isClickable ? Link : 'div';
                const targetPath = idx === 2 ? '/it-&-technology' : (idx === 3 ? '/ev-sector' : (idx === 1 ? '/real-estate' : (idx === 0 ? '/automobile' : undefined)));
                const wrapperProps = isClickable ? { to: targetPath, onClick: () => window.scrollTo(0, 0) } : {};

                return (
                  <CardWrapper
                    key={idx}
                    {...wrapperProps}
                    className="relative w-full h-[320px] sm:h-[280px] shrink-0 rounded-[16px] sm:rounded-[12px] overflow-hidden group cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.12)] block"
                  >
                    {/* Background Image */}
                    <img
                      src={card.img}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-end pointer-events-none">
                      <h3 className="text-white text-[19px] sm:text-[19px] font-semibold leading-[1.2] mb-1.5 font-['Poppins'] whitespace-pre-line pr-10">
                        {card.title}
                      </h3>
                      <p className="text-gray-300 text-[11px] sm:text-[11px] font-light leading-[1.4] font-['Poppins'] pr-12">
                        {card.desc}
                      </p>
                    </div>

                    {/* Arrow Button */}
                    <div className="absolute bottom-5 right-5 w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:translate-x-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </CardWrapper>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      {/* Shared Background for History & Testimonials */}
      <div className="w-full relative overflow-hidden bg-gradient-to-b from-[#FAFAFA] to-white">
        {/* Shared Layer Blurs */}
        <div
          className="absolute top-[60%] -translate-y-1/2 -left-[200px] w-[200px] h-[400px] bg-[#00A651] rounded-full pointer-events-none z-0"
          style={{ filter: 'blur(200px)', opacity: 0.65 }}
        />
        <div
          className="absolute top-[70%] -translate-y-1/2 -right-[200px] w-[350px] h-[400px] bg-[#23489F] rounded-full pointer-events-none z-0"
          style={{ filter: 'blur(200px)', opacity: 0.35 }}
        />
        {/* Our History Section */}
        <section className="w-full py-10 flex flex-col items-center font-['Poppins'] relative z-10">
          <div className="max-w-[1200px] w-full px-8 flex flex-col items-center relative z-10">
            {/* Header */}
            <div className="flex flex-col items-center mb-20 text-center">
              {/* Top Badge */}
              <div className="inline-flex items-center gap-2 bg-[#F3F4F6] text-[#000000] text-[12px] font-medium px-4 py-2 rounded-full mb-6 shadow-sm border border-gray-100">
                <div className="w-7 h-7 flex items-center justify-center bg-white rounded-full overflow-hidden p-1">
                  <img src={Shield} alt="Shield" className="w-full h-full object-contain" />
                </div>
                <span className="font-['Poppins'] text-[12px] font-light text-[#000000]">
                  Our History
                </span>
              </div>
              <h2 className="text-[34px] md:text-[44px] font-medium text-black leading-[1.2] tracking-tight font-['Poppins']">
                The Story of Our <span className="text-[#234897] text-[34px] md:text-[44px]">Success</span>
              </h2>
            </div>
            {/* Timeline Container */}
            <div className="relative w-full max-w-[1100px] h-[340px] mx-auto hidden md:block">
              {/* Block 2023 */}
              <div className="absolute left-0 top-0 w-[240px] flex flex-col items-start z-10">
                <h3 className="text-[64px] font-black text-black leading-none tracking-tighter font-['Gilroy-SemiBold']">2023</h3>
                <h4 className="text-[17px] font-normal text-gray-800 mt-2 font-['Gilroy-Light']">Strengthening Operations</h4>
                <p className="text-[11px] text-gray-500 font-['Gilroy-Light'] mt-2 leading-[1.3]">
                  Optimized internal processes and enhanced <br />system performance to support a growing <br /> number of users and investments.
                </p>
                <HistoryGraphic isSquare={false} className="-mt-4" avatars={[client1, client2, client3]} />
              </div>
              {/* Block 2024 */}
              <div className="absolute left-[280px] top-[140px] w-[240px] flex flex-col items-start z-10">
                <h3 className="text-[64px] font-black text-black leading-none tracking-tighter font-['Gilroy-SemiBold']">2024</h3>
                <h4 className="text-[17px] font-normal text-gray-800 mt-2 font-['Gilroy-Light']">Advanced Platform Features</h4>
                <p className="text-[11px] text-gray-500 font-['Gilroy-Light'] mt-2 leading-[1.3]">
                  Introduced enhanced tracking tools and <br />smoother processes to improve user <br />experience and investment management.
                </p>
                <HistoryGraphic isSquare={true} className="-mt-3" avatars={[client4, client5, client6]} />
              </div>
              {/* Block 2025 */}
              <div className="absolute left-[560px] top-0 w-[240px] flex flex-col items-start z-10">
                <h3 className="text-[64px] font-black text-black leading-none tracking-tighter font-['Gilroy-SemiBold']">2025</h3>
                <h4 className="text-[17px] font-normal text-gray-800 mt-2 font-['Gilroy-Light']">Scaling Investment Opportunities</h4>
                <p className="text-[11px] text-gray-500 font-['Gilroy-Light'] mt-2 leading-[1.3]">
                  Expanded into more sectors and strengthened <br />diversified strategies to support long term <br />growth for users.
                </p>
                <HistoryGraphic isSquare={false} className="-mt-5" avatars={[client7, client8, client9]} />
              </div>
              {/* Block 2026 */}
              <div className="absolute left-[840px] top-[140px] w-[240px] flex flex-col items-start z-10">
                <h3 className="text-[64px] font-black text-black leading-none tracking-tighter font-['Gilroy-SemiBold']">2026</h3>
                <h4 className="text-[17px] font-normal text-gray-800 mt-2 font-['Gilroy-Light']">Future Focus and Innovation</h4>
                <p className="text-[11px] text-gray-500 font-['Gilroy-Light'] mt-2 leading-[1.3]">
                  Continuing to evolve with new technologies and investment strategies while focusing on long - term growth.
                </p>
                <HistoryGraphic isSquare={true} className="-mt-3" avatars={[client10, client11, client12]} />
              </div>
            </div>
            {/* Mobile Fallback */}
            <div className="w-full flex flex-col gap-10 md:hidden mt-8">
              <div className="flex flex-col items-start text-left">
                <h3 className="text-[48px] font-black text-black leading-none font-['Gilroy-SemiBold']">2023</h3>
                <h4 className="text-[16px] font-normal text-gray-800 mt-1 font-['Gilroy-Light']">Strengthening Operations</h4>
                <p className="text-[13px] text-gray-500 font-['Gilroy-Light'] mt-2">Optimized internal processes and enhanced system performance to support a growing number of users and investments.</p>
                <MobileHistoryGraphic isSquare={false} avatars={[client1, client2, client3]} />
              </div>
              <div className="flex flex-col items-start text-left">
                <h3 className="text-[48px] font-black text-black leading-none font-['Gilroy-SemiBold']">2024</h3>
                <h4 className="text-[16px] font-normal text-gray-800 mt-1 font-['Gilroy-Light']">Advanced Platform Features</h4>
                <p className="text-[13px] text-gray-500 font-['Gilroy-Light'] mt-2">Introduced enhanced tracking tools and smoother processes to improve user experience and investment management.</p>
                <MobileHistoryGraphic isSquare={true} avatars={[client4, client5, client6]} />
              </div>
              <div className="flex flex-col items-start text-left">
                <h3 className="text-[48px] font-black text-black leading-none font-['Gilroy-SemiBold']">2025</h3>
                <h4 className="text-[16px] font-normal text-gray-800 mt-1 font-['Gilroy-Light']">Scaling Investment Opportunities</h4>
                <p className="text-[13px] text-gray-500 font-['Gilroy-Light'] mt-2">Expanded into more sectors and strengthened diversified strategies to support long term growth for users.</p>
                <MobileHistoryGraphic isSquare={false} avatars={[client7, client8, client9]} />
              </div>
              <div className="flex flex-col items-start text-left">
                <h3 className="text-[48px] font-black text-black leading-none font-['Gilroy-SemiBold']">2026</h3>
                <h4 className="text-[16px] font-normal text-gray-800 mt-1 font-['Gilroy-Light']">Future Focus and Innovation</h4>
                <p className="text-[13px] text-gray-500 font-['Gilroy-Light'] mt-2">Continuing to evolve with new technologies and investment strategies while focusing on long - term growth.</p>
                <MobileHistoryGraphic isSquare={true} avatars={[client10, client11, client12]} />
              </div>
            </div>
          </div>
        </section>
        {/* Testimonials Section */}
        <section className="w-full py-10 flex flex-col items-center font-['Poppins'] relative z-10">
          <div className="max-w-[1400px] w-full px-6 md:px-16 flex flex-col items-start relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white text-[#000000] text-[13px] font-medium px-4 py-2 rounded-full mb-6 shadow-sm border border-gray-100 font-['Poppins']">
              <div className="w-5 h-5 flex items-center justify-center rounded-full overflow-hidden p-0.5">
                <img src={Shield} alt="Shield" className="w-full h-full object-contain" />
              </div>
              Testimonial
            </div>
            {/* Heading */}
            <h2 className="text-[34px] md:text-[44px] font-medium text-black leading-[1.2] tracking-tight font-['Poppins'] mb-8">
              Client Success <span className="text-[#234897] font-['Poppins']">Stories</span>
            </h2>
            {/* Cards Row Container */}
            <div className="w-full overflow-hidden">
              <div className="flex items-stretch gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-10 " style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {testimonialsData.map((testimonial, idx) => (
                  <div key={idx} className="relative w-[240px] shrink-0 snap-center bg-white rounded-3xl p-5 border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] mt-6 flex flex-col">
                    {/* Quote Icon */}
                    <div className="absolute -top-6 left-5 w-10 h-10 bg-[#120F0F] rounded-full flex items-center justify-center shadow-lg">
                      <img src={Cotation} alt="Quote" className="w-4 h-4 object-contain" />
                    </div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-2 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} width="12" height="12" viewBox="0 0 24 24" fill="#FE8B75" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                        </svg>
                      ))}
                    </div>
                    {/* Text */}
                    <p className="flex-1 text-[13px] text-[#797979] font-['Manrope'] leading-relaxed mb-3 min-h-[80px]">
                      {testimonial.text}
                    </p>
                    {/* Divider */}
                    <div className="w-full h-[1px] bg-gray-200 mb-3" />
                    {/* Footer (Avatar + Details) */}
                    <div className="flex items-center gap-4">
                      <img src={testimonial.img} alt={testimonial.name} className="w-11 h-11 rounded-full object-cover border border-gray-200 shadow-sm" />
                      <div className="flex flex-col">
                        <span className="text-[14px] font-semibold text-[#453232] font-['Manrope']">{testimonial.name}</span>
                        <span className="text-[11px] text-[#797979] font-['Manrope']">{testimonial.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Unified Main Section */}
      <div className="relative w-full bg-white font-sans overflow-hidden flex flex-col items-center">
        {/* Background wrapper matching screen height to constrain LoginBackground */}
        <div className="absolute top-0 left-0 w-full h-screen pointer-events-none">
          <LoginBackground />
        </div>

        <div className="w-full relative z-20">
          <Navbar />
        </div>

        {/* Hero Content Wrapper */}
        <div className="relative z-10 flex flex-col items-center w-full px-6 md:px-16 pt-[120px] md:pt-[200px] min-h-screen">

          {/* Hero Content Wrapper */}
          <div className="flex flex-col items-center justify-center flex-1 w-full">

            {/* Top Pill */}
            <div className="bg-[#D9D9D95E] text-[#000000] text-[13px] font-light px-5 py-2 rounded-full mb-6 font-['Poppins'] text-center">
              Smart Solutions for Wealth Building Growth
            </div>

            {/* Headline */}
            <h1 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[52px] xl:text-[54px] 2xl:text-[54px] font-medium text-[#000000] text-center leading-[1.1] max-w-[900px] tracking-tight font-['Poppins']">
              Navigate Smart Investment Opportunities With Confidence
            </h1>

            {/* Subtitle */}
            <p className="text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] xl:text-[16px] 2xl:text-[16px] text-[#00000099] text-center max-w-[600px] mt-6 leading-relaxed font-['Manrope']">
              We provide structured investment solutions designed to help individuals achieve <br className="hidden md:block" />
              their goals, whether you're starting small.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
              <Link
                to="/plans"
                onClick={() => window.scrollTo(0, 0)}
                className="flex items-center justify-center w-full sm:w-auto gap-2 bg-[#043573]/90 text-white px-6 py-3 rounded-full text-[13px] font-semibold hover:bg-[#043573] transition-colors font-['Google Sans Flex']"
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
                onClick={() => window.scrollTo(0, 0)}
                className="w-full sm:w-auto flex items-center justify-center bg-black text-white px-8 py-3 rounded-full text-[13px] font-semibold hover:bg-gray-800 transition-colors font-['Google Sans Flex']"
              >
                Join Us Today
              </Link>
            </div>

          </div>

          {/* Bottom Cards */}
          <div className="w-full max-w-[1178px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 mt-20">

            {/* Card 1 */}
            <div
              className="relative rounded-[30px] lg:rounded-t-[30px] lg:rounded-b-none p-6 flex flex-col justify-center w-full lg:w-[221px] h-[107px] mx-auto"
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
                  <span className="text-[13px] font-medium text-[#043573] font-['Poppins']">Portfolio Tracking</span>
                  <span className="text-[32px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    24/7
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="relative rounded-[30px] lg:rounded-t-[30px] lg:rounded-b-none p-6 flex flex-col justify-center w-full lg:w-[221px] h-[107px] mx-auto"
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
                  <span className="text-[13px] font-medium text-[#043573] font-['Poppins']">Active Plans</span>
                  <span className="text-[32px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    12 Plans
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="relative rounded-[30px] lg:rounded-t-[30px] lg:rounded-b-none p-6 flex flex-col justify-center w-full lg:w-[221px] h-[107px] mx-auto"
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
                  <span className="text-[13px] font-medium text-[#043573] font-['Poppins']">Average Return</span>
                  <span className="text-[32px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    9.2%
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div
              className="relative rounded-[30px] lg:rounded-t-[30px] lg:rounded-b-none p-6 flex flex-col justify-center w-full lg:w-[221px] h-[107px] mx-auto"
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
                  <span className="text-[13px] font-medium text-[#043573] font-['Poppins']">Maintenance Fees</span>
                  <span className="text-[32px] font-medium font-['Poppins'] text-transparent bg-clip-text bg-gradient-to-br from-[#0090A6] to-[#00401F] leading-none tracking-tight mt-2">
                    ₹0
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
        {/* End of Hero Content Wrapper */}

        <div className="w-full relative z-10">
          <WhyChooseSection />
          <HowItWorksSection />
          <OurInvestmentsSection />
          <Footer />
        </div>
      </div>


    </>
  );
}
