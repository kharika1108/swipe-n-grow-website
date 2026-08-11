import React, { useState, useMemo, useRef, useEffect } from 'react';
import { FiTrendingUp, FiBarChart2, FiArrowRight, FiInfo } from 'react-icons/fi';
import { BsWallet2, BsShieldCheck } from 'react-icons/bs';
import Navbar from './Navbar';
import LoginBackground from './LoginBackground';
import investGraph from './assets/Graph.png';
import investGlow from './assets/Ellipse.png';
import Rectangle from './assets/Rectangle.png';
import riseIcon from './assets/Rise.png';
import miniGraphIcon from './assets/MiniGraph.png';
import walletIcon from './assets/wallet.png';
import lineImg from './assets/Line.png';
import verify from './assets/shield.png';

// Selected Plan / Select Budget section assets
import face1 from './assets/face1.png';
import face2 from './assets/face2.png';
import face3 from './assets/face3.png';
import halfLogo from './assets/Halflogo.png';
import greenShield from './assets/greenshield.png';
import fastIcon from './assets/storm.png';
import sliceGraphIcon from './assets/SliceGraph.png';
import hoursdays from './assets/days.png';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

/* Add this in your index.html <head> if Poppins isn't already loaded:
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
*/

const TERMS = {
  short: { label: 'Short Term (4)', rate: 0.0195, days: 30 },
  mid: { label: 'Mid Term (4)', rate: 0.045, days: 90 },
  long: { label: 'Long Term (4)', rate: 0.11, days: 365 },
};

const PRESETS = [1050, 1100, 2000];
const MIN_AMOUNT = 100;
const MAX_AMOUNT = 2000;

const PLAN_RATE = 0.0195;
const PLAN_DAYS = 30;
const PLAN_APR = 24;

// Shared styling for cards across the page
function GradientBorderCard({ className = '', radius = 'rounded-2xl', children }) {
  return (
    <div className={`border border-gray-200 shadow-sm bg-white overflow-hidden ${radius} ${className}`}>
      {children}
    </div>
  );
}

export default function CalculatorPage() {
  const location = useLocation();
  const passedPlan = location.state?.plan;

  const [term, setTerm] = useState(() => {
    if (passedPlan?.term) return passedPlan.term.toLowerCase();
    return 'short';
  });

  const getPlanDetailsForTerm = (t) => {
    switch (t) {
      case 'mid': return { title: 'Basic Plan', min: 2000, max: 10000 };
      case 'long': return { title: 'Starter Plan', min: 10000, max: 25000 };
      case 'short':
      default: return { title: 'Foundation Plan', min: 100, max: 2000 };
    }
  };

  const { title: planTitle, min: currentMinAmount, max: currentMaxAmount } = getPlanDetailsForTerm(term);

  const [amount, setAmount] = useState(() => {
    if (passedPlan?.minAmount) {
      let val = passedPlan.minAmount.replace('₹', '').replace(',', '');
      if (val.includes('K')) {
        return parseFloat(val.replace('K', '')) * 1000;
      }
      return parseFloat(val) || currentMinAmount;
    }
    return currentMinAmount;
  });

  const [budgetAmount, setBudgetAmount] = useState(amount);

  useEffect(() => {
    // When the term changes (e.g. from the tabs), ensure the amount is within bounds
    if (amount < currentMinAmount) {
      setAmount(currentMinAmount);
      setBudgetAmount(currentMinAmount);
    } else if (amount > currentMaxAmount) {
      setAmount(currentMaxAmount);
      setBudgetAmount(currentMaxAmount);
    }
  }, [term, currentMinAmount, currentMaxAmount]);

  const { totalReturns, totalMaturity, dailyReturn, days } = useMemo(() => {
    const { rate, days } = TERMS[term];
    const returns = Math.round(amount * rate);
    return {
      totalReturns: returns,
      totalMaturity: amount + returns,
      dailyReturn: Math.max(1, Math.round(returns / days)),
      days,
    };
  }, [term, amount]);

  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <style>{`
        .investment-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #4B7C2F, #FFFFFF);
          outline: none;
        }
        .investment-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 26px;
          height: 26px;
          border-radius: 9999px;
          background: #16A34A;
          border: 4px solid #FFFFFF;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
          cursor: pointer;
        }
        .investment-slider::-moz-range-thumb {
          width: 26px;
          height: 26px;
          border-radius: 9999px;
          background: #16A34A;
          border: 4px solid #FFFFFF;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
          cursor: pointer;
        }
        .investment-slider::-moz-range-track {
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #4B7C2F, #FFFFFF);
        }
      `}</style>

      <div className="absolute top-0 left-0 w-full h-screen pointer-events-none z-0">
        <LoginBackground />
      </div>
      <Navbar active="calculator" />

      <main className="relative z-[1] px-4 sm:px-6 pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-20">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center px-2">
          <h1 style={{ fontFamily: "'Poppins'", fontWeight: 500, fontStyle: 'Medium', fontSize: '44px', lineHeight: '55px', letterSpacing: '-1%', color: '#000000' }} className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Estimate what your <span className="text-[#234997]">Money</span> becomes.
          </h1>
          <p style={{ fontFamily: "'Poppins'", fontWeight: 400, fontStyle: 'Regular', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', color: '#000000' }} className="mt-3 md:mt-4 text-gray-500 text-sm md:text-base">
            Calculate your returns instantly and plan your investments with precision.
          </p>
        </div>

        {/* Calculator Card — Enclosed in a large glassmorphic container matching Plans page */}
        <div className="max-w-full mx-auto mt-10 md:mt-14 bg-[#FFFFFFB3] rounded-[40px] p-6 sm:p-8 md:p-10 shadow-sm border border-white/50 backdrop-blur-xl relative z-10">
          {/* Term Tabs */}
          <div className="inline-flex items-center gap-1 sm:gap-2 mb-8 bg-[#F5F5F5] rounded-full p-1.5 flex-wrap">
            {Object.entries(TERMS).map(([key, val]) => (
              <button
                key={key}
                onClick={() => setTerm(key)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold font-['Poppins'] transition-colors whitespace-nowrap ${term === key
                  ? 'bg-[#23489F] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {val.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_1fr] gap-6">
            {/* Investment Amount Card */}

            <div
              className="relative overflow-hidden rounded-2xl p-5 sm:p-6 text-white h-full"
              style={{
                backgroundImage: `url(${Rectangle})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              {/* Diagonal light glow */}
              <img
                src={investGlow}
                alt=""
                className="absolute pointer-events-none mix-blend-screen"
                style={{
                  width: '300px',
                  height: '400px',
                  top: '-30px',
                  right: '-45px',
                  transform: 'rotate(10deg)',
                  objectFit: 'contain',
                }}
              />

              {/* Ascending trend graph */}
              <div
                className="absolute inset-x-0 bottom-0 w-full h-[82%] pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, #C5EE74 0%, #718842 100%)',
                  WebkitMaskImage: `url(${investGraph})`,
                  WebkitMaskSize: 'cover',
                  WebkitMaskPosition: 'bottom',
                  WebkitMaskRepeat: 'no-repeat',
                  maskImage: `url(${investGraph})`,
                  maskSize: 'cover',
                  maskPosition: 'bottom',
                  maskRepeat: 'no-repeat',
                }}
              />

              <div className="relative flex flex-col h-full">
                <h3 style={{ fontFamily: "'Poppins'", fontWeight: 600, fontStyle: 'SemiBold', fontSize: '24px', lineHeight: '100%', color: '#ffffff' }}>Investment amount</h3>
                <p className="text-xs mt-4" style={{ color: '#E3E3E3', fontFamily: "'Poppins'", fontWeight: 400, fontStyle: 'Regular', fontSize: '14px', lineHeight: '100%', letterSpacing: '0%', color: '#ffffff' }}>Choose any amount between ₹{currentMinAmount} and ₹{currentMaxAmount >= 1000 ? `${currentMaxAmount / 1000}k` : currentMaxAmount}.</p>

                <div className="mt-3 sm:mt-4 mb-8 sm:mb-10" style={{ color: '#FFFFFF', fontFamily: 'Gilroy-SemiBold', fontWeight: 400, fontSize: '62px' }}>
                  {fmt(amount)}
                </div>

                <p className="mt-6 sm:mt-8" style={{ color: '#E3E3E3', fontFamily: 'Poppins', fontWeight: 400, fontSize: '13px' }}>Per Investment in {planTitle}</p>
                <input
                  type="range"
                  min={currentMinAmount}
                  max={currentMaxAmount}
                  step={10}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="investment-slider w-full mt-3 mb-2"
                />
                <div className="flex justify-between text-xs mt-1" style={{ color: '#E3E3E3' }}>
                  <span>₹ {currentMinAmount}</span>
                  <span>₹ {currentMaxAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex gap-2 mt-auto pt-6">
                  {PRESETS.map((p) => (
                    <button
                      key={p}
                      onClick={() => setAmount(p)}
                      className={`flex-1 py-3 sm:py-4 rounded-[20px] text-xs font-semibold transition-colors ${amount === p
                        ? 'bg-white text-gray-900'
                        : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                    >
                      {fmt(p)}
                    </button>
                  ))}
                </div>
              </div>
            </div>


            {/* Right column */}
            <div className="flex flex-col gap-6">
              {/* Stat cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <GradientBorderCard>
                  <StatCard
                    label="Total of Maturity"
                    value={fmt(totalMaturity)}
                    icon={<img src={riseIcon} alt="" className="w-10 h-10 object-contain" />}
                  />
                </GradientBorderCard>
                <GradientBorderCard>
                  <StatCard
                    label="Total Returns"
                    value={fmt(totalReturns)}
                    icon={<img src={miniGraphIcon} alt="" className="w-10 h-10 object-contain" />}
                  />
                </GradientBorderCard>
                <GradientBorderCard>
                  <StatCard
                    label="Daily Return"
                    value={fmt(dailyReturn)}
                    icon={<img src={walletIcon} alt="" className="w-10 h-10 object-contain" />}
                  />
                </GradientBorderCard>
              </div>

              {/* Investment Summary */}
              <GradientBorderCard className="p-5 sm:p-6 flex-1 shadow-sm">
                <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', fontSize: '18px', color: '#000000' }}>Your Investment Summary</h3>

                <div className="flex items-center justify-between relative gap-2 px-8 p-3">
                  <div>
                    <p className="text-gray-400 text-xs">You Invest</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{fmt(amount)}</p>
                  </div>

                  <div className="relative flex items-center justify-center w-10 h-20 shrink-0">
                    <img
                      src={lineImg}
                      alt=""
                      className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-auto object-contain pointer-events-none"
                    />
                    <div className="relative z-10 w-10 h-10 rounded-full bg-[#E7F7E8] flex items-center justify-center">
                      <FiArrowRight className="w-5 h-5 text-[#000000]" />
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-gray-400 text-xs">You Receive</p>
                    <p className="text-xl sm:text-2xl font-bold text-green-600 mt-1">{fmt(totalMaturity)}</p>
                    <p className="text-green-600 text-xs mt-0.5">In {days} Days</p>
                  </div>
                </div>

                <button style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: 'Medium', fontSize: '12px', color: '#FFFFFF' }} className="w-full mt-6 bg-[#00A651] py-3.5 rounded-[20px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                  Start Investing {fmt(amount)} <FiArrowRight className="w-4 h-4" />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#6F6F6F] mt-4">
                  <img src={verify} alt="" className="w-3.5 h-3.5 object-contain" /> Secure . Transparent . Trusted by 10,000+ Investors
                </p>
              </GradientBorderCard>
            </div>
          </div>


          {/* Selected Plan + Select Budget promo section */}
          <div className="max-w-full mx-auto mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GradientBorderCard radius="rounded-[32px]" className="h-full">
              <SelectedPlanCard planTitle={planTitle} />
            </GradientBorderCard>
            <GradientBorderCard radius="rounded-[28px]" className="h-full">
              <SelectBudgetCard
                budgetAmount={budgetAmount}
                setBudgetAmount={setBudgetAmount}
                fmt={fmt}
                planTitle={planTitle}
              />
            </GradientBorderCard>
          </div>

          {/* Bottom Features */}
          <div className="w-full bg-transparent relative z-10 py-20">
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

                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-black">
                      Complete Control
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '10px', lineHeight: '12px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                      Withdraw or adjust your savings
                      <br />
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

                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-black">
                      Secure & Trusted
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '10px', lineHeight: '12px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                      Bank-level security for peace
                      <br />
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

                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-black">
                      Fast & Easy
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '10px', lineHeight: '12px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                      Invest, track & grow
                      <br />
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

                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-black">
                      Smart Automation
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontWeight: 275, fontStyle: "ExtraLight", fontSize: '10px', lineHeight: '12px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }}>
                      Save & invest your spare
                      <br />
                      change automatically
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-center text-[11px] text-gray-400 mt-8 px-4">
                *Returns shown are projected based on {planTitle}'s expected {PLAN_APR}% p.a. rate. Actual returns may vary slightly.
              </p>
            </div>
          </div>
        </div>
      </main>
      < Footer />
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="p-4 sm:p-5 flex flex-col h-full bg-white rounded-2xl justify-between min-h-[110px]">
      <p className="text-[#8E9BAE] font-medium text-xs sm:text-[13px] font-['Poppins']">{label}</p>
      <div className="flex items-center justify-between mt-1">
        <p style={{ fontFamily: 'Gilroy-SemiBold', fontWeight: 400, fontSize: '28px', color: '#000000' }}>{value}</p>
        <div className="shrink-0 flex items-center justify-center">
          {icon}
        </div>
      </div>
    </div>
  );
}

function SelectedPlanCard({ planTitle = 'Foundation Plan' }) {
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const observer = new ResizeObserver((entries) => {
      setContainerWidth(entries[0].contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let animationFrame;
    let startTime = Date.now();

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      setTime(elapsed);
      animationFrame = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const RINGS = {
    outer: { radius: containerWidth * 0.46, color: '#F2F3F5' },
    middle: { radius: containerWidth * 0.33, color: '#E7E8EB' },
    inner: { radius: containerWidth * 0.2, color: '#FFFFFF' },
  };

  const AVATARS = [
    { src: face1, ring: 'outer', speed: 0.4, offset: 0 },
    { src: face2, ring: 'inner', speed: 0.6, offset: 60 },
    { src: face3, ring: 'middle', speed: 0.3, offset: 120 },
  ];

  const toRad = (deg) => (deg * Math.PI) / 180;

  return (
    <div className="relative rounded-[32px] bg-white overflow-hidden flex flex-col h-full">
      <div className="px-5 sm:px-6 pt-5 sm:pt-6">
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '15px', color: '#000000' }}>Selected Plan</p>
            <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', fontSize: '25px', color: '#000000' }}>{planTitle}</h3>
          </div>
          <div className="text-right">
            <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '12px', color: '#00A651' }}>{PLAN_APR}% p.a. · {PLAN_DAYS}-day lock-in</p>
            <p style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', fontSize: '25px', color: '#00A651' }}>{PLAN_APR}%</p>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="relative flex-1 overflow-hidden" style={{ minHeight: '180px' }}>
        {containerWidth > 0 && (
          <>
            {Object.values(RINGS).map((r, i) => (
              <div
                key={i}
                className="absolute left-1/2 -translate-x-1/2 rounded-full"
                style={{ width: r.radius * 2, height: r.radius * 2, bottom: -r.radius, background: r.color }}
              />
            ))}

            <img
              src={halfLogo}
              alt=""
              className="absolute left-1/2 bottom-0 -translate-x-1/2 w-16 sm:w-20 object-contain z-20"
            />

            {AVATARS.map((a, i) => {
              const progress = Math.sin(time * a.speed + a.offset);
              const currentAngle = 10 + (progress + 1) * 80;

              const r = RINGS[a.ring].radius;
              const rad = toRad(currentAngle);
              const x = r * Math.cos(rad);
              const y = r * Math.sin(rad);
              const tangentAngle = currentAngle - 90;

              return (
                <div
                  key={i}
                  className="absolute z-30"
                  style={{ left: `calc(50% + ${x}px)`, bottom: `${y}px`, transform: 'translate(-50%, 50%)' }}
                >
                  <div
                    className="flex flex-col items-center"
                    style={{ transform: `rotate(${tangentAngle}deg)`, transformOrigin: 'center center' }}
                  >
                    <span
                      className="text-xs sm:text-sm font-bold text-gray-800 mb-1.5"
                      style={{ transform: `rotate(${-tangentAngle}deg)`, display: 'inline-block' }}
                    >
                      {PLAN_APR}%
                    </span>
                    <img
                      src={a.src}
                      alt=""
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-md"
                      style={{ transform: `rotate(${-tangentAngle}deg)`, display: 'block' }}
                    />
                  </div>
                </div>
              );
            })}

            <button className="absolute bottom-4 right-4 bg-[#00A651] text-white font-semibold px-5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm hover:opacity-90 transition-opacity z-40 shadow-md">
              Join with us
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function SelectBudgetCard({ budgetAmount, setBudgetAmount, fmt, planTitle = 'Foundation Plan' }) {
  return (
    <div className="rounded-[28px] bg-white p-5 sm:p-6 flex flex-col h-full">
      <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '15px', color: '#000000' }}>Select budget</p>
      <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', fontSize: '25px', color: '#000000' }}>If you bumped this ....</h3>

      <div className="flex flex-col gap-3 mt-6 flex-1">
        {PRESETS.map((p) => {
          const isActive = budgetAmount === p;
          const gain = Math.round(p * PLAN_RATE);
          return (
            <button
              key={p}
              onClick={() => setBudgetAmount(p)}
              className={`flex items-center justify-between rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 text-left transition-colors gap-2 ${isActive ? 'bg-[#E7F7E8] border border-[#00A651]/40' : 'bg-gray-50 border border-transparent hover:bg-gray-100'
                }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${isActive ? 'bg-[#00A651] text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                >
                  {p >= 1000 ? `${(p / 1000).toFixed(p % 1000 === 0 ? 0 : 1)}K` : p}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 text-sm truncate">Invest {fmt(p)}</p>
                  <p className="text-xs text-gray-400">{PLAN_DAYS} days</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-xs ${isActive ? 'text-green-600' : 'text-gray-400'}`}>Returns</p>
                <p className={`font-bold ${isActive ? 'text-green-600' : 'text-gray-700'}`}>+{fmt(gain)}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-5">
        <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
          <FiInfo className="w-4 h-4 text-gray-400 shrink-0" />
          <p className="text-[11px] text-gray-500 leading-tight">
            Your returns are projected based on <span className="font-semibold text-gray-700">{planTitle}'s expected {PLAN_APR}% p.a. rate.</span>
          </p>
        </div>
        <button className="shrink-0 bg-[#00A651] text-white font-semibold px-6 py-3 rounded-[20px] hover:opacity-90 transition-opacity text-sm whitespace-nowrap">
          Start with {fmt(budgetAmount)}
        </button>
      </div>
    </div>
  );
}

function FeatureItem({ icon, badge, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-200 flex items-center justify-center shrink-0 bg-white">
        {badge ?? icon}
      </span>
      <div className="min-w-0">
        <p className="font-semibold text-gray-900 text-sm">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}