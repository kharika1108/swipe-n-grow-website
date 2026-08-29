import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import ITSectorImg from './assets/IT-Sector.png';
import ITSector2Img from './assets/it_simple_microchip.jpg';
import ITSector3Img from './assets/it_simple_cloud.jpg';
import LoginBackground from './LoginBackground';
import Charts from './assets/Charts.png';
import Footer from './Footer';

export default function PortfolioPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const portfolioItems = [
    { name: 'Auto Mobile', path: '/automobile' },
    { name: 'Real Estate', path: '/real-estate' },
    { name: 'IT & Technology', path: '/portfolio' },
    { name: 'EV', path: '/ev-sector' }
  ];

  const filteredItems = portfolioItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-['Poppins'] overflow-x-hidden relative">
      <Navbar />

      {/* Header Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[100vh] z-0 pointer-events-none">
        <LoginBackground />
      </div>
      <div className="hidden lg:block absolute top-[140px] right-0 w-[50%] h-[400px] z-0 pointer-events-none">
        <img src={ITSectorImg} alt="City Background" className="w-full h-full object-contain object-right-top opacity-100" />
      </div>

      <div className="pt-[100px] md:pt-[140px] px-6 md:px-16 max-w-[1400px] mx-auto relative z-10">

        {/* Hero Section */}
        <div className="max-w-full mb-16">
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[1.1] mb-6">
            <span style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: "Medium", lineHeight: '1.2', letterSpacing: '-1%', verticalAlign: 'middle', color: '#000000', }}>Technology & IT</span><br />
            <span style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: "Medium", lineHeight: '1.2', letterSpacing: '-1%', verticalAlign: 'middle', color: '#23489F' }}>investment Strategy</span>
          </h1>
          <p style={{ fontFamily: 'Poppins', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '30px' }} className="max-w-[600px] font-normal text-[12px] leading-[1.4] sm:text-[13px] md:text-[14px] md:leading-[1.5] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">
            Capturing long-term value across IT services, SaaS, fintech and deep-tech startups in the digital economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link to="/login" className="bg-[#00A651] text-white px-8 py-3 rounded-xl text-[14px] font-semibold hover:bg-[#008C44] transition-colors flex items-center justify-center">
              Invest Now
            </Link>
            <button className="bg-white text-[#23489F] px-8 py-3 rounded-xl text-[14px] font-semibold border border-[#00A651] hover:bg-gray-50 transition-colors">
              Download Brochure
            </button>
          </div>

          {/* Top Badges */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            <div className="bg-white/70 hover:bg-white shadow-sm border border-gray-100 rounded-xl px-4 py-2 flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <img src={Charts} alt="High Growth" className="w-4 h-4 rounded-full object-contain" />
              </div>
              <div className="flex flex-col shrink-0">
                <span style={{ fontSize: '12px', fontWeight: 400, color: '#000000', fontStyle: "Regular" }}>High Growth</span>
                <span style={{ fontSize: '10px', fontWeight: 400, color: '#000000', fontStyle: "Regular" }}>Sector Potential</span>
              </div>
            </div>
            <div className="bg-white/70 hover:bg-white shadow-sm border border-gray-100 rounded-xl px-4 py-2 flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <img src={Charts} alt="Diversified" className="w-4 h-4 rounded-full object-contain" />
              </div>
              <div className="flex flex-col shrink-0">
                <span style={{ fontSize: '12px', fontWeight: 400, color: '#000000', fontStyle: "Regular" }}>Diversified</span>
                <span style={{ fontSize: '10px', fontWeight: 400, color: '#000000', fontStyle: "Regular" }}>Across Segments</span>
              </div>
            </div>
            <div className="bg-white/70 hover:bg-white shadow-sm border border-gray-100 rounded-xl px-4 py-2 flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </div>
              <div className="flex flex-col shrink-0">
                <span style={{ fontSize: '12px', fontWeight: 400, color: '#000000', fontStyle: "Regular" }}>Long Term</span>
                <span style={{ fontSize: '10px', fontWeight: 400, color: '#000000', fontStyle: "Regular" }}>Wealth Creation</span>
              </div>
            </div>
          </div>

        </div>
        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12 pb-14 w-full">

          {/* Left Column */}
          <div className="flex-1 w-full lg:max-w-[800px]">
            <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-4 flex flex-col gap-6 mb-8 w-full">
              {/* Featured Image */}
              <div className="relative w-full h-[250px] md:h-[400px] rounded-xl overflow-hidden shadow-lg">
                <img src={ITSector2Img} alt="IT Sector Chart" className="w-full h-full object-cover" />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="w-10 h-10 rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform bg-gradient-to-br from-[#00A651] to-[#E0E0E0]">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="white"
                    >
                      <path d="M5 3L19 12L5 21V3Z" fill="#FFFFFF" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full lg:max-w-[420px] xl:max-w-[560px]">

              {/* Text Content */}
              <h2 className="text-[24px] font-semibold text-black mb-4">Technology & IT Investment Strategy</h2>
              <p style={{ fontFamily: 'Poppins', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '20px' }} className="font-light text-[12px] leading-[140%] sm:text-[13px] sm:leading-[150%] md:text-[14px] md:leading-[155%] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">
                Capturing long-term value across IT services, SaaS, fintech, and deep-tech startups in the digital economy.
              </p>
              <p style={{ fontFamily: 'Poppins', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '20px' }} className="font-light text-[12px] leading-[140%] sm:text-[13px] sm:leading-[150%] md:text-[14px] md:leading-[155%] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">
                India's IT sector - home to global giants like TCS, Infosys, and Wipro - as well as a thriving startup ecosystem, presents unmatched investment opportunities. Our approach blends fundamental analysis with sector intelligence to identify winners across market caps.
              </p>
            </div>

            <div className="w-full lg:max-w-[420px] xl:max-w-[560px]">

              <h3 className="text-[24px] font-semibold text-black mb-4">Why Invest in Technology & IT</h3>
              <p style={{ fontFamily: 'Poppins', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '20px' }} className="font-light text-[12px] leading-[140%] sm:text-[13px] sm:leading-[150%] md:text-[14px] md:leading-[155%] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">
                The global digital economy is expanding at an unprecedented
                pace. India's IT sector contributes over $250 billion in exports and continues to attract global investment. Our investment thesis focuses on secular growth trends that transcend economic cycles.
              </p>

              <ul className="flex flex-col gap-3 mb-10">
                <li className="flex items-start gap-3">

                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>

                  <span style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: "Regular", fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>India is the global IT services capital</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  <span style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: "Regular", fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>AI, cloud, and data driving next growth wave</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  <span style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: "Regular", fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>Strong earnings visibility in IT services</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  <span style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: "Regular", fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>Startup ecosystem producing global unicorns</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  <span style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: "Regular", fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>Rupee depreciation benefits IT exporters</span>
                </li>
              </ul>
            </div>

            <div className="w-full lg:max-w-[420px] xl:max-w-[560px]">

              <h3 className="text-[24px] font-semibold text-black mb-4">Fintech & Digital Finance Investments</h3>
              <p style={{ fontFamily: 'Poppins', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', marginBottom: '20px' }} className="font-light text-[12px] leading-[140%] sm:text-[13px] sm:leading-[150%] md:text-[14px] md:leading-[155%] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">
                Fintech is disrupting traditional banking and financial services with payments, lending, insurance, and wealth management solutions. We identify high-quality fintech companies with scalable business models and strong regulatory standing for your investment portfolio.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[350px] shrink-0">
            {/* Search Funds */}
            <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#FFFFFF] to-[#000000]">
              <div className="bg-white backdrop-blur-sm rounded-xl p-6 relative">
                <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '16px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold', marginBottom: '15px' }}>
                  Search Funds
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Keyword, Name, ID..."
                    className="w-full bg-[#F5F5F5] rounded-xl pl-4 pr-12 py-3 text-[12px] outline-none font-['Poppins'] placeholder-[#A3A3A3]"
                  />
                  <button className="absolute right-1 top-1 bottom-1 w-9 bg-[#00A651] rounded-lg flex items-center justify-center hover:bg-[#008C44] transition-colors">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Our Portfolio */}
            <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#000000] to-[#FFFFFF] mt-10">
              <div className="bg-white backdrop-blur-sm rounded-xl p-6 h-[350px] relative overflow-hidden">
                <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '16px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold', marginBottom: '15px' }}>
                  Our Portfolio
                </h3>

                <div className="flex flex-col gap-3">
                  {filteredItems.map((item) => {
                    const isActive = item.name === 'IT & Technology';
                    return (
                      <Link key={item.name} to={item.path} className={`${isActive ? 'bg-[#00A651] shadow-md' : 'bg-[#F5F5F5] hover:bg-gray-200'} rounded-xl px-5 py-4 flex justify-between items-center cursor-pointer transition-colors block`}>
                        <span className={`text-[13px] font-semibold ${isActive ? 'text-white' : 'text-black'}`}>{item.name}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                      </Link>
                    );
                  })}
                  {filteredItems.length === 0 && (
                    <div className="text-center text-sm text-gray-500 py-4">No funds found</div>
                  )}
                </div>
              </div>
            </div>
            {/* Right Side Green Glow */}
            <div
              className="absolute top-[85%] right-[-20%] w-[300px] h-[380px] bg-[#00A651] rounded-full blur-[140px] opacity-40 pointer-events-none z-0"
              style={{ transform: 'translateY(-50%)' }}
            />

            {/* Small Image Placeholder (if necessary) */}
            <div className="mt-10 lg:mt-24 w-full lg:w-[500px] h-[200px] lg:h-[300px] lg:-ml-[200px] rounded-xl shadow-lg bg-gradient-to-r from-[#FFFFFF] to-[#00A651]/15 p-4 z-10 relative" >
              <img src={ITSector3Img} alt="Secondary View" className="w-full h-full object-cover rounded-xl" />
            </div>
          </div>
        </div>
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

      <Footer />

    </div>
  );
}
