import React from 'react';
import investment1 from './assets/investment1.png';
import investment2 from './assets/investment2.png';
import investment3 from './assets/investment3.png';
import investment4 from './assets/investment4.png';
import vector from './assets/Vector.png';
import vector1 from './assets/Vector 1.png';
import vector2 from './assets/Vector 2.png';
import vector3 from './assets/Vector 3.png';
import Activity from './assets/Activity.png';

export default function OurInvestmentsSection() {
  const cards = [
    {
      title: "IT Sector\nInvestments",
      desc: "Capturing long-term value across IT services, SaaS, fintech, and deep-tech startups in the digital economy.",
      img: investment1
    },
    {
      title: "EV Sector\nGrowth",
      desc: "Capturing transformational opportunities in India's booming EV industry across infrastructure.",
      img: investment2
    },
    {
      title: "Real Estate\nInvestments",
      desc: "Strategically curated portfolio delivering consistent long-term returns premium property investments.",
      img: investment3
    },
    {
      title: "Automobile\nIndustry Growth",
      desc: "Capturing transformational opportunities in India's booming automobile industry across ancillaries.",
      img: investment4
    }
  ];

  return (
    <section className="w-full flex flex-col items-center font-['Poppins'] relative overflow-hidden py-10">
      
      {/* Background Soft Glows */}
      <div className="absolute top-[0%] left-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-70 pointer-events-none" />

      <div className="max-w-[1400px] w-full px-16 flex flex-col items-start relative z-10">
        
        {/* Header Section */}
        <div className="w-full flex justify-between items-end mb-16">
          <div className="flex flex-col items-start">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-1 bg-[#F3F4F6] text-[#000000] text-[12px] font-medium px-4 py-2 rounded-full mb-6 shadow-sm border border-white/50">
              <div className="w-6 h-6 flex items-center justify-center rounded-md overflow-hidden p-1 bg-white">
                <img src={Activity} alt="Activity" className="w-full h-full object-contain" />
              </div>
              <span className="font-['Poppins']">
              Our Investments
              </span>
            </div>

            <h2 className="text-[44px] md:text-[52px] font-medium text-black leading-[1.2] tracking-tight font-['Poppins']">
              Diverse Investment Options<br/>
              for <span className="text-[#284895]">Consistent Growth</span>
            </h2>
          </div>

          {/* Decorative Chevrons */}
          <div className="hidden md:block relative w-[240px] h-[80px] mr-12">
            <img src={vector1} alt="Chevron" className="absolute top-0 -left-[0px] h-full object-contain opacity-120 z-40" />
            <img src={vector2} alt="Chevron" className="absolute top-0 left-[50px] h-full object-contain opacity-90 z-30" />
            <img src={vector3} alt="Chevron" className="absolute top-0 left-[100px] h-full object-contain opacity-60 z-20" />
            <img src={vector} alt="Chevron" className="absolute top-0 left-[150px] h-full object-contain opacity-30 z-10" />
          </div>
        </div>

        {/* Cards Row Container */}
        <div className="w-full overflow-hidden">
          <div className="flex gap-6 overflow-x-auto pb-10 pt-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {cards.map((card, idx) => (
              <div 
                key={idx} 
                className="relative w-[340px] h-[320px] shrink-0 rounded-[12px] overflow-hidden group snap-center cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
              >
                {/* Background Image */}
                <img 
                  src={card.img} 
                  alt={card.title} 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
