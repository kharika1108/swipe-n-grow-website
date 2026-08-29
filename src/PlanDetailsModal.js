import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MinIcon from "./assets/Min-amount.png";
import MaxIcon from "./assets/Charts.png";
import ShieldIcon from "./assets/shield.png";
import { TERMS } from './CalculatorPage';

export default function PlanDetailsModal({ plan, onClose }) {
  const navigate = useNavigate();

  // Parse min and max amounts from strings like "₹100" and "₹2.0K"
  const parseAmount = (str) => {
    if (!str) return 0;
    let val = str.replace('₹', '').replace(',', '');
    if (val.includes('K')) {
      return parseFloat(val.replace('K', '')) * 1000;
    }
    return parseFloat(val);
  };

  const minAmt = parseAmount(plan.minAmount);
  const maxAmt = parseAmount(plan.maxAmount);

  const [investmentAmount, setInvestmentAmount] = useState(minAmt || 100);
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    setInvestmentAmount(minAmt || 100);
    setIsMaximized(false);
  }, [plan, minAmt]);

  useEffect(() => {
    // Disable scroll on both body and html to guarantee background doesn't scroll
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (!plan) return null;

  // Use the exact unified calculation formula from TERMS
  const termKey = plan?.term?.toLowerCase() || 'short';
  const { rate, days } = TERMS[termKey] || TERMS['short'];
  
  const estimatedReturn = Math.round(investmentAmount * rate);
  const totalMaturity = investmentAmount + estimatedReturn;
  const dailyReturnAvg = Math.max(1, Math.round(estimatedReturn / days)).toLocaleString('en-IN');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className={`relative bg-gradient-to-b from-[#FBFBFC] to-[#CAECDB] ${isMaximized ? 'w-full h-full max-w-full max-h-full rounded-none m-0' : 'w-full max-w-[800px] max-h-[85vh] rounded-[24px] m-4'} overflow-y-auto shadow-2xl p-6 flex flex-col z-10 hide-scrollbar transition-all duration-300`}>

        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#E6F6ED] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h2 style={{ fontFamily: 'Poppins', fontWeight: '600', lineHeight: '100%', color: '#000000', fontStyle: 'normal', letterSpacing: '0%' }} className="text-[16px] sm:text-[17px] md:text-[18px] lg:text-[18px] xl:text-[19px] 2xl:text-[19px]"> {plan.title} </h2>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', lineHeight: '100%', color: '#000000', fontStyle: 'normal', letterSpacing: '0%', verticalAlign: 'middle', marginTop: '6px' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">Secure your financial future with out investment plan.</p>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <button onClick={() => setIsMaximized(!isMaximized)} title={isMaximized ? "Restore" : "Maximize"} className="p-1.5 hover:bg-black/5 rounded-full transition-colors">
              {isMaximized ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="12" height="12" />
                  <rect x="8" y="8" width="12" height="12" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                </svg>
              )}
            </button>
            <button onClick={onClose} title="Close" className="p-1.5 hover:bg-red-100 hover:text-red-500 rounded-full transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* 4 Stats Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-xl p-[1px] bg-gradient-to-b from-[#000000] to-[#6D6D6D]">
            <div className="flex items-center gap-3 bg-white rounded-[11px] p-3 w-full h-full">
              <div className="w-8 h-8 rounded-[10px] bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <img src={MinIcon} alt="Min Icon" className="w-4 h-4 object-contain" />
              </div>
              <div className="flex flex-col">
                <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontStyle: 'Regular', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', marginBottom: '0.25rem' }} className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[11px] xl:text-[12px] 2xl:text-[12px]">Min amount</span>
                <span className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px] font-medium text-[#00A651] leading-none">{plan.minAmount}</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-[1px] bg-gradient-to-b from-[#000000] to-[#6D6D6D]">
            <div className="flex items-center gap-3 bg-white rounded-[11px] p-3 w-full h-full">
              <div className="w-8 h-8 rounded-[10px] bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <img src={MaxIcon} alt="Max Icon" className="w-4 h-4 object-contain" />
              </div>
              <div className="flex flex-col">
                <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontStyle: 'Regular', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', marginBottom: '0.25rem' }} className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[11px] xl:text-[12px] 2xl:text-[12px]">Max amount</span>
                <span className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px] font-medium text-[#00A651] leading-none">{plan.maxAmount}</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-[1px] bg-gradient-to-b from-[#000000] to-[#6D6D6D]">
            <div className="flex items-center gap-3 bg-white rounded-[11px] p-3 w-full h-full">
              <div className="w-8 h-8 rounded-[10px] bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="1.5" className="relative z-10">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                  <text x="12" y="15.5" fontSize="8" fontWeight="bold" fill="#00A651" stroke="none" textAnchor="middle" style={{ fontFamily: 'sans-serif' }}>24</text>
                </svg>
              </div>
              <div className="flex flex-col">
                <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontStyle: 'Regular', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', marginBottom: '0.25rem' }} className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[11px] xl:text-[12px] 2xl:text-[12px]">Returns p.a.</span>
                <span className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px] font-medium text-[#00A651] leading-none">24%</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-[1px] bg-gradient-to-b from-[#000000] to-[#6D6D6D]">
            <div className="flex items-center gap-3 bg-white rounded-[11px] p-3 w-full h-full">
              <div className="w-8 h-8 rounded-[10px] bg-[#E7F7E8] flex items-center justify-center shrink-0">
                <img src={MinIcon} alt="Min Icon" className="w-4 h-4 object-contain" />
              </div>
              <div className="flex flex-col">
                <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontStyle: 'Regular', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', marginBottom: '0.25rem' }} className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[11px] xl:text-[12px] 2xl:text-[12px]">Daily Returns</span>
                <span className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px] font-medium text-[#00A651] leading-none">{plan.dailyInterest}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Return Calculator Area */}
        <div className="flex justify-between items-center mb-3">
          <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', fontStyle: 'SemiBold', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle' }} className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px]">Return Calculator</h3>
          <span className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[11px] xl:text-[12px] 2xl:text-[12px] text-[#000000] font-['Poppins']" >Drag to see your returns</span>
        </div>
        <div className="rounded-2xl p-[1px] bg-gradient-to-b from-[#000000] to-[#6D6D6D] mb-6">
          <div className="bg-white rounded-[15px] p-5 w-full h-full">

            <div >
              <span style={{ fontFamily: 'Gilroy-SemiBold', fontWeight: '400', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000' }} className="text-[18px] sm:text-[19px] md:text-[20px] lg:text-[20px] xl:text-[22px] 2xl:text-[22px]">₹{investmentAmount}</span>
            </div>
            <span style={{ fontFamily: 'Poppins', fontWeight: '300', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', fontStyle: 'light', color: '#7A7A7A' }} className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[11px] xl:text-[12px] 2xl:text-[12px]">Investment amount</span>

            {/* Custom Slider */}
            <div className="relative w-full h-8 flex items-center mb-1">
              <input
                type="range"
                min={minAmt}
                max={maxAmt}
                step="100"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-200 rounded-full appearance-none outline-none cursor-pointer z-10"
                style={{
                  background: "linear-gradient(90deg, #037E3D, #F8F8F8)"
                }}
              />
              <style jsx>{`
              input[type=range]::-webkit-slider-thumb {
                appearance: none;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                background: #00A651;
                cursor: pointer;
                border: 3px solid white;
                
              }
            `}</style>
            </div>
            <div className="flex justify-between text-[10px] text-gray-400 mb-6">
              <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#555555' }}>₹ {minAmt}</span>
              <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#555555' }}>₹ {maxAmt}</span>
            </div>

            {/* Calculator Output Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div className="bg-[#F9F9F9] rounded-xl p-3 border border-gray-100 flex items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-[#E6F6ED] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular', marginBottom: '6px' }}>Estimated Return</span>
                  <span style={{ fontFamily: 'Poppins', fontWeight: '500', fontSize: '13px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#00A651', fontStyle: 'Medium', marginBottom: '6px' }}>₹{estimatedReturn}</span>
                  <span style={{ fontFamily: 'Poppins', fontWeight: '300', fontSize: '9px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#7A7A7A', fontStyle: 'Light' }}>over 30 days</span>
                </div>
              </div>

              <div className="bg-[#F9F9F9] rounded-xl p-3 border border-gray-100 flex items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-[#E6F6ED] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular', marginBottom: '6px' }}>Total at maturity</span>
                  <span style={{ fontFamily: 'Poppins', fontWeight: '500', fontSize: '13px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#00A651', fontStyle: 'Medium', marginBottom: '6px' }}>₹{totalMaturity}</span>
                  <span style={{ fontFamily: 'Poppins', fontWeight: '300', fontSize: '9px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#7A7A7A', fontStyle: 'Light' }}>Principal + Returns</span>
                </div>
              </div>

              <div className="bg-[#F9F9F9] rounded-xl p-3 border border-gray-100 flex items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-[#E6F6ED] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular', marginBottom: '6px' }}>Daily Return</span>
                  <span style={{ fontFamily: 'Poppins', fontWeight: '500', fontSize: '13px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#00A651', fontStyle: 'Medium', marginBottom: '6px' }}>₹{dailyReturnAvg}</span>
                  <span style={{ fontFamily: 'Poppins', fontWeight: '300', fontSize: '9px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#7A7A7A', fontStyle: 'Light' }}>on average</span>
                </div>
              </div>
            </div>
          </div>

        </div>
        <div className="bg-white p-3 rounded-2xl mb-4 flex items-center justify-center gap-1 ">

          <img src={ShieldIcon} alt="Shield" className="w-3 h-3 object-contain" />
          <span style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#6F6F6F', fontStyle: 'Regular' }}>
            Secure. Transparent. Trusted by 10,000+ investors.
          </span>
        </div>

        <div className="mb-8">
          <h3 style={{ fontFamily: 'Poppins', fontWeight: '600', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'SemiBold', marginBottom: '15px' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">Terms & Notes</h3>
          <ul className="flex flex-col gap-2">
            <li className="flex items-start gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>Returns are indicative.</span> Daily yields shown are average. Final returns may vary, nothing absolute for future is guaranteed.
              </p>
            </li>
            <li className="flex items-start gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>Lock-in is firm.</span> Funds are committed for the lock-in days. Early withdrawal is not supported on this plan.
              </p>
            </li>
            <li className="flex items-start gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>Withdrawal at maturity</span> is processed within 1 working day. You can roll over or withdraw to your bank.
              </p>
            </li>
            <li className="flex items-start gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '11px', lineHeight: '15px', letterSpacing: '０%', verticalAlign: 'middle', color: '#００００００', fontStyle: 'Regular' }}>No fees.</span> Zero entry, exit, or management fees on this plan.
              </p>
            </li>
            <li className="flex items-start gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#81BD93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: '600', fontSize: '11px', lineHeight: '15px', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular' }}>Tax.</span> Returns are treated as income and taxed at your slab rate. We Provide an annual statement.
              </p>
            </li>
            <li className="flex items-start gap-2 mt-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
              <p style={{ fontFamily: 'Poppins', fontWeight: '400', fontSize: '10px', lineHeight: '100%', letterSpacing: '0%', verticalAlign: 'middle', color: '#000000', fontStyle: 'Regular', marginTop: '3px' }}>
                All values shown are estimates. Past returns are not guaranteed.
              </p>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-auto">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl border bg-white border-gray-200 text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px] font-semibold text-black hover:bg-gray-50 transition-colors font-['Poppins']"
          >
            Close
          </button>
          <button
            onClick={() => navigate('/calculator', { state: { plan } })}
            className="px-6 py-2 rounded-xl bg-[#068F33] text-white text-[12px] font-medium hover:bg-[#008c44] transition-colors flex items-center gap-1"
          >
            Get Started
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}
