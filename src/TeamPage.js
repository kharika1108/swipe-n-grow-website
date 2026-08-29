import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import LoginBackground from './LoginBackground';
import Shield from './assets/shield.png';
import GreenShield from './assets/greenshield.png';
import GraduationCap from './assets/Graduate.png';
import ChartIcon from './assets/Charts.png';
import LinkedInIcon from './assets/LinkedIn-1.png';
import Container from './Container';

export default function TeamPage() {
   return (
      <div className="min-h-screen bg-[#FDFDFD] font-['Poppins'] overflow-x-hidden relative">
         <Navbar />

         {/* Header Background Elements */}
         <div className="absolute top-0 left-0 w-full h-[100vh] z-0 pointer-events-none">
            <LoginBackground hideShield={true} />
         </div>

         <div className="pt-[100px] md:pt-[140px] px-6 md:px-16 max-w-[1400px] mx-auto relative z-10 flex flex-col items-center lg:items-start lg:flex-row gap-10">

            {/* Left Side: Hero Text */}
            <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10">

               {/* Top Badge */}
               <div className="inline-flex items-center gap-2 bg-[#D9D9D95E] px-3 py-2 rounded-full mb-6 shadow-sm">
                  <div className="w-5 h-5 flex items-center justify-center bg-white rounded-full overflow-hidden p-0.5">
                     <img src={GreenShield} alt="Green Shield" className="w-full h-full object-contain" />
                  </div>
                  <div style={{ fontFamily: 'Poppins', fontWeight: '300', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }}>
                     Our Team
                  </div>
               </div>

               <h1 style={{ fontFamily: 'Poppins', letterSpacing: '-1%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Medium' }} className="mb-6 font-medium text-[28px] leading-[1.2] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[46px] 2xl:text-[46px]">
                  The People Behind <br className="hidden lg:block" />
                  <span style={{ fontFamily: 'Poppins', letterSpacing: '-1%', verticalAlign: 'middle', color: '#23489F', fontStyle: 'Medium' }} className="font-medium text-[28px] leading-[1.2] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[46px] 2xl:text-[46px]">SwipeN</span>
                  <span style={{ fontFamily: 'Poppins', letterSpacing: '-1%', verticalAlign: 'middle', color: '#0B9718', fontStyle: 'Medium' }} className="font-medium text-[28px] leading-[1.2] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[46px] 2xl:text-[46px]">Grow</span>'s Success
               </h1>

               <p style={{ fontFamily: 'Poppins', fontWeight: '400', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }} className="mb-8 max-w-[600px] text-[12px] leading-[1.4] sm:text-[13px] md:text-[14px] md:leading-[1.6] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">
                  A passionate team of financial experts, technologists, and strategists committed to helping you invest smarter and achieve your financial goals.
               </p>

               <div className="flex flex-row sm:flex-row gap-4 mb-12">
                  <button 
                     onClick={() => document.getElementById('experts')?.scrollIntoView({ behavior: 'smooth' })}
                     className="bg-[#23489F] text-white px-4 py-3 rounded-xl text-[14px] font-semibold hover:bg-blue-800 transition-colors font-['Poppins']">
                     Meet our Experts
                  </button>
                  <Link to="/contact" className="bg-white text-[#23489F] px-4 py-3 rounded-xl text-[14px] font-semibold border border-[#23489F] hover:bg-gray-50 transition-colors font-['Poppins'] inline-block text-center">
                     Join Our Team
                  </Link>
               </div>

               {/* Small Feature Badges */}
               <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100">
                     <div className="w-8 h-8 rounded-md flex items-center justify-center">
                        <img src={ChartIcon} alt="Chart Icon" className="w-7 h-7 object-contain" />
                     </div>
                     <div className="flex flex-col text-left">
                        <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '0.25rem' }}>High Growth</span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>Sector Potential</span>
                     </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100">
                     <div className="w-8 h-8 rounded-md flex items-center justify-center">
                        <img src={ChartIcon} alt="Chart Icon" className="w-7 h-7 object-contain bg-[#E7F7E8]" />
                     </div>
                     <div className="flex flex-col text-left">
                        <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '0.25rem' }}>Diversified</span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>Across Segments</span>
                     </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100">
                     <div className="w-8 h-8 rounded-md bg-[#E7F7E8] flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                     </div>
                     <div className="flex flex-col text-left">
                        <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '0.25rem' }}>Long Term</span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>Wealth Creation</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Right Side: Cards */}
            <div className="flex-1 w-full flex flex-col items-center lg:items-end gap-6 relative mt-10 lg:mt-20 z-10">
               {/* Background blurred elements for right side */}
               <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-[#00A651] rounded-full blur-[140px] opacity-20 pointer-events-none z-0" />
               <div className="absolute top-[60%] left-[10%] w-[250px] h-[250px] bg-[#23489F] rounded-full blur-[140px] opacity-20 pointer-events-none z-0" />

               {/* Large Background Shield */}
               <div className="absolute top-[27%] left-[20%] w-[300px] h-[150px] opacity-20 pointer-events-none z-0 rotate-[-25deg]">
                  <img src={Shield} alt="Decorative Shield" className="w-full h-full object-contain" />
               </div>

               {/* Card 1 */}
               <div className="relative z-10 lg:top-[10%] lg:right-[25%] bg-white rounded-[24px] p-3 flex items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] w-full max-w-[230px] lg:-translate-x-12 transform lg:rotate-3 transition-transform hover:rotate-0">
                  <div className="w-10 h-10 rounded-full border-2 border-[#88D8B7] bg-[#D9F4E7] flex items-center justify-center shrink-0">
                     <img src={GraduationCap} alt="Graduation Cap" className="w-6 h-6 object-contain" />
                  </div>
                  <div className="flex flex-col text-left">
                     <h4 className="text-[14px] font-semibold text-black leading-tight">Expertise</h4>
                     <p className="text-[11px] text-gray-600 leading-snug mt-1">Deep Domain Knowledge<br />in Investments and<br />Finance</p>
                  </div>
               </div>

               {/* Card 2 */}
               <div className="relative z-10 lg:top-[10%] lg:right-[15%] bg-white rounded-[24px] p-3 flex items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] w-full max-w-[230px] lg:translate-x-8 transform lg:rotate-2 transition-transform hover:rotate-0">
                  <div className="w-10 h-10 rounded-full border-2 border-[#88D8B7] bg-[#D9F4E7] flex items-center justify-center shrink-0">
                     <img src={GreenShield} alt="Green Shield" className="w-6 h-6 object-contain" />
                  </div>
                  <div className="flex flex-col text-left">
                     <h4 className="text-[14px] font-semibold text-black leading-tight">Trust</h4>
                     <p className="text-[11px] text-gray-600 leading-snug mt-1">Transparent Process &<br />Client-First Approach</p>
                  </div>
               </div>

               {/* Card 3 */}
               <div className="relative z-10 lg:top-[10%] lg:right-[15%] bg-white rounded-[24px] p-3 flex items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] w-full max-w-[230px] lg:-translate-x-12 transform lg:-rotate-2 transition-transform hover:rotate-0">
                  <div className="w-10 h-10 rounded-full border-2 border-[#88D8B7] bg-[#D9F4E7] flex items-center justify-center shrink-0">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B759" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                  </div>
                  <div className="flex flex-col text-left">
                     <h4 className="text-[14px] font-semibold text-black leading-tight">Innovation</h4>
                     <p className="text-[11px] text-gray-600 leading-snug mt-1">Technology Powered<br />Investment Solutions</p>
                  </div>
               </div>

               {/* <div className="absolute top-[5%] right-[10%] hidden lg:flex items-center justify-center">
                   Outer Circle 
                  <div className="w-[45px] h-[45px] rounded-full border-[1.5px] border-[#4CCB89] flex items-center justify-center">

                     Inner Circle 
                     <div className="w-[30px] h-[30px] rounded-full bg-[#10B759] flex items-center justify-center rotate-[-30deg]">
                        <svg
                           width="35"
                           height="35"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="white"
                           strokeWidth="3.5"
                           strokeLinecap="round"
                           strokeLinejoin="round"
                        >
                           <polyline points="18 8 9 17 4 12" />
                        </svg>
                     </div>

                  </div>
               </div> */}
            </div>

         </div>

         {/* Leadership Team Section */}
         <div id="experts" className="w-full mt-20 px-6 md:px-16 max-w-[1400px] mx-auto relative z-10 flex flex-col items-center mb-24">
            <div className="inline-flex items-center gap-2 bg-[#D9D9D95E] px-3 py-2 rounded-full mb-6 shadow-sm">
               <div className="w-5 h-5 flex items-center justify-center bg-white rounded-full overflow-hidden p-0.5">
                  <img src={GreenShield} alt="Green Shield" className="w-full h-full object-contain" />
               </div>
               <div style={{ fontFamily: 'Poppins', fontWeight: '300', fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }}>
                  Leadership Team
               </div>
            </div>

            <h2 style={{ fontFamily: 'Poppins', fontWeight: '500', letterSpacing: '-1%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Medium' }} className="mb-4 text-center text-[18px] sm:text-[20px] md:text-[24px] lg:text-[26px] xl:text-[28px] 2xl:text-[28px]">
               Experienced Leaders, Proven Track Record
            </h2>
            <p style={{ fontFamily: 'Poppins', fontWeight: '300', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }} className="mb-12 text-center max-w-[700px] text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
               Our leadership team combines decades of experience in finance, technology, and business strategy to build a platform you can trust.
            </p>

            {/* Grid of Leaders */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

               {/* Founder & CEO */}
               <div className="rounded-[32px] p-[0.8px] bg-gradient-to-b from-[#FFFFFF] to-[#000000] shadow-sm">
                  <div className="bg-white rounded-[31px] p-8 flex flex-col items-center text-center w-full h-full">
                     <div className="w-[100px] h-[100px] rounded-full bg-[#E3EBF9] flex items-center justify-center mb-6 border-[1px] border-white shadow-[0_0_15px_rgba(0,0,0,0.05)]">
                        <div className="w-16 h-16 rounded-full bg-[#23489F] flex items-center justify-center text-white">
                           <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        </div>
                     </div>
                     <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold' }} className="mb-3 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">
                        Founder & CEO
                     </h3>
                     <p style={{ fontFamily: 'Poppins', fontWeight: '300', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }} className="text-gray-600 leading-relaxed mb-6 text-[10px] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[12px] 2xl:text-[12px]">
                        Visionary leader with 15+ years of experience in investments and wealth management.
                     </p>
                     <div className="w-10 h-10 rounded-full border-[2px] border-[#E3EBF9] flex items-center justify-center text-[#23489F] hover:bg-blue-50 cursor-pointer mt-auto">
                        <img src={LinkedInIcon} alt="LinkedIn" className="w-4 h-4 object-contain" />
                     </div>
                  </div>
               </div>

               {/* COO */}
               <div className="rounded-[32px] p-[0.8px] bg-gradient-to-b from-[#FFFFFF] to-[#000000] shadow-sm">
                  <div className="bg-white rounded-[31px] p-8 flex flex-col items-center text-center w-full h-full">
                     <div className="w-[100px] h-[100px] rounded-full bg-[#D9F1E5] flex items-center justify-center mb-6 border-[1px] border-white shadow-[0_0_15px_rgba(0,0,0,0.05)]">
                        <div className="w-16 h-16 rounded-full bg-[#10B759] flex items-center justify-center text-white">
                           <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        </div>
                     </div>
                     <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold' }} className="mb-3 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">
                        COO
                     </h3>
                     <p style={{ fontFamily: 'Poppins', fontWeight: '300', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }} className="text-gray-600 leading-relaxed mb-6 text-[10px] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[12px] 2xl:text-[12px]">
                        Operations expert ensuring seamless processes and exceptional client experience.
                     </p>
                     <div className="w-10 h-10 rounded-full border-[2px] border-[#E3EBF9] flex items-center justify-center text-[#23489F] hover:bg-blue-50 cursor-pointer mt-auto">
                        <img src={LinkedInIcon} alt="LinkedIn" className="w-4 h-4 object-contain" />
                     </div>
                  </div>
               </div>

               {/* CTO */}
               <div className="rounded-[32px] p-[0.8px] bg-gradient-to-b from-[#FFFFFF] to-[#000000] shadow-sm">
                  <div className="bg-white rounded-[31px] p-8 flex flex-col items-center text-center w-full h-full">
                     <div className="w-[100px] h-[100px] rounded-full bg-[#E3EBF9] flex items-center justify-center mb-6 border-[1px] border-white shadow-[0_0_15px_rgba(0,0,0,0.05)]">
                        <div className="w-16 h-16 rounded-full bg-[#23489F] flex items-center justify-center text-white">
                           <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        </div>
                     </div>
                     <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold' }} className="mb-3 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">
                        CTO
                     </h3>
                     <p style={{ fontFamily: 'Poppins', fontWeight: '300', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }} className="text-gray-600 leading-relaxed mb-6 text-[10px] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[12px] 2xl:text-[12px]">
                        Technology leader building secure, scalable, and innovative fintech solutions.
                     </p>
                     <div className="w-10 h-10 rounded-full border-[2px] border-[#E3EBF9] flex items-center justify-center text-[#23489F] hover:bg-blue-50 cursor-pointer mt-auto">
                        <img src={LinkedInIcon} alt="LinkedIn" className="w-4 h-4 object-contain" />
                     </div>
                  </div>
               </div>

               {/* Head of Investments */}
               <div className="rounded-[32px] p-[0.8px] bg-gradient-to-b from-[#FFFFFF] to-[#000000] shadow-sm">
                  <div className="bg-white rounded-[31px] p-8 flex flex-col items-center text-center w-full h-full">
                     <div className="w-[100px] h-[100px] rounded-full bg-[#D9F1E5] flex items-center justify-center mb-6 border-[1px] border-white shadow-[0_0_15px_rgba(0,0,0,0.05)]">
                        <div className="w-16 h-16 rounded-full bg-[#10B759] flex items-center justify-center text-white">
                           <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        </div>
                     </div>
                     <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold' }} className="mb-3 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">
                        Head of Investments
                     </h3>
                     <p style={{ fontFamily: 'Poppins', fontWeight: '300', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Light' }} className="text-gray-600 leading-relaxed mb-6 text-[10px] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[12px] 2xl:text-[12px]">
                        Investment strategist with expertise in portfolio management and research.
                     </p>
                     <div className="w-10 h-10 rounded-full border-[2px] border-[#E3EBF9] flex items-center justify-center text-[#23489F] hover:bg-blue-50 cursor-pointer mt-auto">
                        <img src={LinkedInIcon} alt="LinkedIn" className="w-4 h-4 object-contain" />
                     </div>
                  </div>
               </div>

            </div>
         </div>

         {/* CTA Banner */}
         <div className="w-full px-6 md:px-8 max-w-[1400px] mx-auto relative z-10 mb-20">

            <Container />

         </div>

         {/* Bottom Features */}
         <div className="w-full bg-transparent relative z-10 py-8">
            <div className="max-w-[1100px] mx-auto px-6 md:px-16">
               <div className="flex flex-col sm:flex-row flex-wrap justify-between gap-6">
                  <div className="flex items-center gap-4">
                     <div className="p-[1px] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#000000]">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shrink-0">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#23489F"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <path d="M12 2l2.4 2.4L18 4l.6 3.4 3 1.8-1.8 3L21.6 15l-3 1.8L18 20l-3.6-.4L12 22l-2.4-2.4L6 20l-.6-3.4-3-1.8 1.8-3L2.4 9l3-1.8L6 4l3.6.4z" />
                              <text
                                 x="12"
                                 y="15.5"
                                 fontSize="9"
                                 fontWeight="bold"
                                 textAnchor="middle"
                                 fill="#23489F"
                                 stroke="none"
                              >
                                 24
                              </text>
                           </svg>
                        </div>
                     </div>

                     <div className="flex flex-col lg:max-w-[150px]">
                        <span className="text-[12px] font-semibold text-black">
                           Complete Control
                        </span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '12px', lineHeight: '155%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                           Withdraw or adjust your savings
                           
                           anytime seamlessly
                        </span>
                     </div>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className="p-[1px] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#000000]">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shrink-0">
                           <svg width="20" height="20" viewBox="0 0 24 24" fill="#00A651">
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                              <path
                                 d="M9 12l2 2 4-4"
                                 stroke="#FFFFFF"
                                 strokeWidth="2.5"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 fill="none"
                              />
                           </svg>
                        </div>
                     </div>

                     <div className="flex flex-col lg:max-w-[150px]">
                        <span className="text-[12px] font-semibold text-black">
                           Secure & Trusted
                        </span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '12px', lineHeight: '155%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                           Bank-level security for peace
                           
                           of mind
                        </span>
                     </div>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className="p-[1px] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#000000]">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shrink-0">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="#FFA500"
                              stroke="#FFA500"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                           </svg>
                        </div>
                     </div>

                     <div className="flex flex-col lg:max-w-[150px]">
                        <span className="text-[12px] font-semibold text-black">
                           Fast & Easy
                        </span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '12px', lineHeight: '155%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                           Invest, track & grow
                           
                           effortlessly
                        </span>
                     </div>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className="p-[1px] rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#000000]">
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shrink-0 text-[#00A651]">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
                              <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
                           </svg>
                        </div>
                     </div>

                     <div className="flex flex-col lg:max-w-[150px]">
                        <span className="text-[12px] font-semibold text-black">
                           Smart Automation
                        </span>
                        <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '12px', lineHeight: '155%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                           Save & invest your spare
                           
                           change automatically
                        </span>
                     </div>
                  </div>
               </div>
               <div className="text-center mt-12 text-[9px] text-gray-400">
                  *Returns shown are projected based on Foundation Plan's expected 24% p.a. rate. Actual returns may vary slightly.
               </div>
            </div>
         </div>

         {/* Bottom Right Green Blur Layer (Ellipse 45) */}
         <div className="absolute bottom-[16%] right-[-10%] w-[190px] h-[400px] bg-[#00A651] rounded-full blur-[140px] opacity-40 pointer-events-none z-0" />

         <Footer />
      </div>
   );
}
