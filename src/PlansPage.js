import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import LoginBackground from './LoginBackground';
import Lock from './assets/Lock.png';
import Arrow from './assets/Arrow - Right.png';
import PlanDetailsModal from './PlanDetailsModal';

import { TERMS } from './CalculatorPage';

const parseAmt = (str) => {
  let val = str.replace('₹', '').replace(',', '');
  if (val.endsWith('K')) return parseFloat(val) * 1000;
  return parseFloat(val);
};

export default function PlansPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ALL');
  const [selectedPlan, setSelectedPlan] = useState(null);

  const basePlans = [
    { title: 'Foundation Plan', isTrending: true, term: 'SHORT', minAmount: '₹100', maxAmount: '₹2.0K' },
    { title: 'Basic Plan', isTrending: true, term: 'MID', minAmount: '₹2.0K', maxAmount: '₹10.0K' },
    { title: 'Starter Plan', isTrending: true, term: 'LONG', minAmount: '₹10.0K', maxAmount: '₹25.0K' },
    { title: 'Foundation Plan', isTrending: false, term: 'SHORT', minAmount: '₹100', maxAmount: '₹2.0K' },
    { title: 'Basic Plan', isTrending: false, term: 'MID', minAmount: '₹2.0K', maxAmount: '₹10.0K' },
    { title: 'Starter Plan', isTrending: true, term: 'LONG', minAmount: '₹10.0K', maxAmount: '₹25.0K' },
    { title: 'Foundation Plan', isTrending: true, term: 'SHORT', minAmount: '₹100', maxAmount: '₹2.0K' },
    { title: 'Basic Plan', isTrending: false, term: 'MID', minAmount: '₹2.0K', maxAmount: '₹10.0K' },
    { title: 'Starter Plan', isTrending: true, term: 'LONG', minAmount: '₹10.0K', maxAmount: '₹25.0K' },
    { title: 'Foundation Plan', isTrending: false, term: 'SHORT', minAmount: '₹100', maxAmount: '₹2.0K' },
    { title: 'Basic Plan', isTrending: false, term: 'MID', minAmount: '₹2.0K', maxAmount: '₹10.0K' },
    { title: 'Starter Plan', isTrending: true, term: 'LONG', minAmount: '₹10.0K', maxAmount: '₹25.0K' },
  ];

  const plans = basePlans.map(p => {
    const termKey = p.term.toLowerCase();
    const { rate, days } = TERMS[termKey];
    const maxAmt = parseAmt(p.maxAmount);
    const returns = Math.round(maxAmt * rate);
    const dailyReturn = Math.max(1, Math.round(returns / days));
    
    return {
      ...p,
      lockIn: `${days} Days`,
      dailyInterest: `₹${dailyReturn.toLocaleString('en-IN')}`,
      totalInterest: `₹${returns.toLocaleString('en-IN')}`,
    };
  });

  const filteredPlans = activeTab === 'ALL' ? plans : plans.filter(p => p.term === activeTab);

  // Dynamically calculate tabs based on actual plan counts
  const tabs = [
    { id: 'ALL', label: `ALL (${plans.length})` },
    { id: 'SHORT', label: `Short Term (${plans.filter(p => p.term === 'SHORT').length})` },
    { id: 'MID', label: `Mid Term (${plans.filter(p => p.term === 'MID').length})` },
    { id: 'LONG', label: `Long Term (${plans.filter(p => p.term === 'LONG').length})` },
  ];

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-hidden flex flex-col items-center">
      <Navbar />

      <div className="absolute top-0 left-0 w-full h-screen pointer-events-none z-0">
        <LoginBackground />
      </div>

      {/* Background Blurs (Ellipse 45, etc.) spanning down to the cards */}
      <div
        className="absolute w-[200px] h-[150px] md:w-[450px] md:h-[250px] bg-[#00A651] rounded-full pointer-events-none z-0"
        style={{ top: '55%', right: '-10%', mdRight: '-35%', filter: 'blur(150px)', opacity: 0.95 }}
      />

      {/* Ellipse 49: Blue blur between cards and footer */}
      <div
        className="absolute w-[100px] h-[150px] md:w-[150px] md:h-[214px] bg-[#23489F] rounded-full pointer-events-none z-0"
        style={{ bottom: '15%', left: '-10%', mdLeft: '-10%', filter: 'blur(100px)', opacity: 0.75 }}
      />


      {/* Hero Section */}
      <div className="relative w-full pt-32 pb-8 flex flex-col items-center justify-center text-center px-4 z-10">

        <h1 className="text-[36px] sm:text-[42px] md:text-[46px] lg:text-[50px] xl:text-[54px] 2xl:text-[54px] font-medium text-black leading-[1.2] relative z-10 font-['Poppins']">
          Flexible Plans Designed for <br className="hidden md:block" />
          Your <span className="text-[#23489F]">Investment Goals</span>
        </h1>
        <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px] text-gray-600 mt-2 relative z-10 font-regular font-['Poppins']">
          Investment plans for every goal. Conservative to aggressive growth.
        </p>
      </div>

      {/* Main Container with Blue Border */}
      <div className="w-full max-w-[1300px] px-2 md:px-6 mb-24 relative z-10">
        {/* Shorter Glassmorphism Background (Stops after 2 rows) */}
        <div className="absolute top-0 left-2 right-2 md:left-6 md:right-6 h-full rounded-[30px] bg-[#FFFFFFB3] backdrop-blur -z-10 shadow-sm"></div>

        <div className="w-full p-8 relative">

          {/* Tabs & Notice */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-6 relative z-10">
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 rounded-full text-[11px] font-medium transition-colors font-['Poppins'] ${activeTab === tab.id
                    ? 'bg-[#23489F] text-white'
                    : 'bg-[#F3F4F6] text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px] text-[#000000] font-['Poppins'] font-ExtraLight mt-4 md:mt-0">
              <img src={Lock} alt="Lock" className="w-3 h-3 object-contain" />
              Returns shown are indicative — not guaranteed
            </div>
          </div>

          {/* Grid of Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative z-10 px-2 md:px-10">
            {filteredPlans.map((plan, idx) => (
              <div
                key={idx}
                className="relative rounded-[24px] p-[1px] bg-gradient-to-b from-[#437BFF] to-transparent shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-transform hover:-translate-y-1"
              >
                <div className="relative bg-white w-full h-full rounded-[23px] p-8 flex flex-col overflow-hidden">
                  {/* Trending Badge */}
                  {plan.isTrending && (
                    <div className="absolute top-0 right-0 bg-gradient-to-b from-[#437BFF] to-[#0D1A39] text-white text-[10px] font-medium px-4 py-1.5 rounded-bl-[16px] rounded-tr-[24px] font-['Poppins']">
                      TRENDING
                    </div>
                  )}

                  <h3 className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[22px] 2xl:text-[22px] font-semibold text-[#1E3A8A] font-['Poppins'] mb-1">
                    {plan.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px] text-[#000000] font-['Poppins'] mb-6">
                    Flexible investment plan for your financial goals
                  </p>

                  <div className="flex items-end gap-1 mb-6 flex-wrap">
                    <span className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[22px] 2xl:text-[22px] font-semibold text-[#23489F] font-['Poppins'] leading-none">
                      {plan.minAmount} - {plan.maxAmount} <span className="text-[18px] sm:text-[20px] md:text-[25px] lg:text-[25px] xl:text-[28px] 2xl:text-[28px] text-[#D1D5DB] font-['Poppins'] font-semibold">/ month</span>
                    </span>

                  </div>

                  <div className="w-full h-[1px] bg-[#00000040] mb-6" />

                  <div className="flex flex-col gap-4 font-['Poppins'] font-regular mb-8">
                    <div className="flex justify-between items-center text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px]">
                      <span className="text-[#000000]">Daily Interest</span>
                      <span className="text-[#00A651] font-semibold">{plan.dailyInterest}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px]">
                      <span className="text-[#000000]">Lock-in Period</span>
                      <span className="text-[#000000] font-regular">{plan.lockIn}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px]">
                      <span className="text-[#000000]">Total Interest</span>
                      <span className="text-[#000000] font-regular">{plan.totalInterest}</span>
                    </div>
                  </div>

                  <div className="flex flex-col xl:flex-row items-center gap-3 mt-auto w-full">
                    <button 
                      onClick={() => setSelectedPlan(plan)}
                      className="w-full xl:w-auto flex-1 py-2 px-4 rounded-2xl border border-[#23489F] text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px] font-medium text-[#000000] hover:bg-blue-50 transition-colors font-['Poppins'] bg-[#F5F5F5]"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => navigate('/calculator', { state: { plan } })}
                      className="w-full xl:w-auto flex-1 py-2 px-4 rounded-2xl bg-[#23489F] text-white text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px] font-medium flex items-center justify-center gap-1 hover:bg-[#1E3A8A] transition-colors font-['Poppins']"
                    >
                      Get Started
                      <img src={Arrow} alt="Arrow" className=" w-4 h-4 object-contain" />
                    </button>
                  </div>
                </div>

              </div>

            ))}

          </div>

        </div>
      </div>

      <Footer />

      {/* Render the Details Modal if a plan is selected */}
      {selectedPlan && (
        <PlanDetailsModal 
          plan={selectedPlan} 
          onClose={() => setSelectedPlan(null)} 
        />
      )}
    </div>
  );
}
