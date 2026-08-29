import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import LoginBackground from './LoginBackground';
import { FiSearch, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { BsWallet2, BsCreditCard } from 'react-icons/bs';
import { BiRupee, BiHeadphone } from 'react-icons/bi';
import { FaChevronRight } from 'react-icons/fa';
import { BsChatText, BsWhatsapp } from 'react-icons/bs';
import { HiOutlineMail } from 'react-icons/hi';
import { FiPhoneCall } from 'react-icons/fi';
import shieldImg from './assets/shield.png';
import correctImg from './assets/correct.png';
import Container from './Container';

const FaqPage = () => {
  const [openFaq, setOpenFaq] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const leftFaqs = [
    {
      question: "What is SwipeNGrow?",
      answer: "SwipeNGrow is a smart investment platform that provides structured, diversified investment plans designed to help you grow your wealth steadily over time with transparency and security."
    },
    {
      question: "How much do I need to start investing?",
      answer: "You can start investing with as little as ₹500 per month depending on the plan you choose. We offer flexible options for every budget."
    },
    {
      question: "Are my investments secure?",
      answer: "Yes, we use bank-level encryption and partner with trusted, regulated financial institutions to ensure your funds are always secure."
    },
    {
      question: "How do I choose the right investment plan?",
      answer: "Our expert-designed risk assessment tool helps you choose a plan tailored to your financial goals, risk appetite, and time horizon."
    },
    {
      question: "Can I track my investments in real-time?",
      answer: "Absolutely. Our dashboard provides real-time updates and detailed analytics on your portfolio performance."
    }
  ];

  const rightFaqs = [
    {
      question: "How do withdrawals work?",
      answer: "Withdrawals are simple and transparent. You can request a withdrawal anytime from your dashboard, and funds are usually credited within 24-48 hours."
    },
    {
      question: "Do I need prior investing experience?",
      answer: "Not at all. SwipeNGrow is designed for everyone—from complete beginners to seasoned investors. Our platform simplifies the entire process."
    },
    {
      question: "What sectors do you invest in?",
      answer: "We diversify across top-performing sectors including technology, renewable energy, real estate, and consumer goods to maximize your returns."
    },
    {
      question: "Are there any hidden fees?",
      answer: "No, we believe in 100% transparency. Any applicable fees or expense ratios are clearly displayed before you make an investment."
    },
    {
      question: "How can I contact support if I have questions?",
      answer: "You can reach our dedicated support team via live chat, email, or phone. We are here to help you every step of the way."
    },
    {
      question: "How long does it take to start seeing returns?",
      answer: "Returns depend on the specific plan and market conditions. Generally, you can track daily growth, but meaningful returns accumulate over the medium to long term."
    },
    {
      question: "Can I modify or cancel my investment?",
      answer: "Yes, depending on the plan type, you can easily modify your SIP amounts or pause investments directly from your dashboard."
    }
  ];

  const allFaqs = [...leftFaqs, ...rightFaqs];

  const filteredFaqs = allFaqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const midpoint = Math.ceil(filteredFaqs.length / 2);
  const displayLeftFaqs = filteredFaqs.slice(0, midpoint);
  const displayRightFaqs = filteredFaqs.slice(midpoint);

  const handleToggleFaq = (question) => {
    setOpenFaq(openFaq === question ? "" : question);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-['Poppins'] overflow-x-hidden relative flex flex-col">
      <Navbar />

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1100px] z-0 pointer-events-none overflow-hidden mix-blend-multiply">
        <LoginBackground hideShield={true} />
        {/* Exact Shield and Checkmark as requested */}
        <div className="absolute top-0 left-0 w-full h-[800px] opacity-20 md:opacity-100 overflow-hidden md:overflow-visible">
          <div className="absolute top-[120px] md:top-[180px] right-[-10px] md:right-[15%] w-10 h-10 lg:w-[44px] lg:h-[44px] rounded-full border border-[#00A651]/40 flex items-center justify-center">
            <img src={correctImg} alt="" className="w-9 h-9 lg:w-[30px] lg:h-[30px] object-contain shadow-sm rounded-full -rotate-[20deg]" />
          </div>
          <img src={shieldImg} alt="" className="absolute top-[250px] md:top-[300px] right-[-50px] md:right-[30%] w-[120px] md:w-[200px] lg:w-[150px] h-auto object-contain opacity-40 -rotate-[30deg]" />
        </div>
      </div>


      <div className="flex-grow pt-[120px] lg:pt-[150px] relative z-10 w-full">

        {/* Header Section */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 justify-center bg-green-50 border border-green-100 px-4 py-1.5 rounded-full mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#08A86B]"></div>
            <span className="text-[10px] font-semibold text-green-600 tracking-wider">FAQ's</span>
          </div>

          <h1 style={{ fontFamily: 'Poppins', letterSpacing: '-1%', verticalAlign: 'middle', color: '#000000' }} className="font-medium text-[30px] leading-[34px] sm:text-[34px] sm:leading-[38px] md:text-[38px] md:leading-[40px] lg:text-[42px] lg:leading-[44px] xl:text-[46px] xl:leading-[44px] 2xl:text-[50px] 2xl:leading-[48px]">
            Frequently Asked<br />
            <span style={{ fontFamily: 'Poppins', color: '#23489F', letterSpacing: '-1%' }} className="font-medium text-[30px] leading-[34px] sm:text-[34px] sm:leading-[38px] md:text-[38px] md:leading-[40px] lg:text-[42px] lg:leading-[44px] xl:text-[46px] xl:leading-[50px] 2xl:text-[50px] 2xl:leading-[54px]">Questions</span>
          </h1>

          <p style={{ fontFamily: 'Poppins', color: '#000000', letterSpacing: '1px' }} className='max-w-[500px] mb-8 mt-4 font-normal text-[11px] leading-[18px] sm:text-[12px] sm:leading-[18px] md:text-[12px] md:leading-[18px] lg:text-[13px] lg:leading-[20px] xl:text-[13px] xl:leading-[20px] 2xl:text-[14px] 2xl:leading-[22px]'>
            Find answers to common questions about our services, investment plans and how SwipeNGrow helps you grow.
          </p>

          <div className="relative w-full max-w-[500px]">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your question..."
              className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-14 pr-6 outline-none focus:border-blue-300 shadow-[0_5px_15px_rgba(0,0,0,0.02)] text-[14px]"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 mt-10 lg:mt-16 overflow-x-auto pb-6 snap-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="flex items-center gap-6 lg:justify-between w-max min-w-full lg:w-auto pr-6 lg:pr-0">

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <BsWallet2 className="text-[#00A651] w-5 h-5" />
              </div>
              <div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, fontStyle: 'Bold', fontSize: '14px', color: '#17223D' }}>Account & Security</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#657189', marginTop: '5px' }}>Manage your account and privacy</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <BiRupee className="text-[#1854CF] w-6 h-6" />
              </div>
              <div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, fontStyle: 'Bold', fontSize: '14px', color: '#17223D' }}>Investments</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#657189', marginTop: '5px' }}>Plans, returns and investment process</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <BsCreditCard className="text-[#00A651] w-5 h-5" />
              </div>
              <div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, fontStyle: 'Bold', fontSize: '14px', color: '#17223D' }}>Payments & Withdrawals</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#657189', marginTop: '5px' }}>Deposits, withdrawals and transactions</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <BiHeadphone className="text-[#1854CF] w-5 h-5" />
              </div>
              <div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, fontStyle: 'Bold', fontSize: '14px', color: '#17223D' }}>Support</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#657189', marginTop: '5px' }}>Help, guidance and technical support</p>
              </div>
            </div>

          </div>
        </div>

        {/* FAQ Grid */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 mt-10 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-4">

            {/* Left Column */}
            <div className="flex flex-col gap-4">
              {displayLeftFaqs.map((faq, index) => {
                const isOpen = openFaq === faq.question;
                return (
                  <div
                    key={index}
                    onClick={() => handleToggleFaq(faq.question)}
                    className={`cursor-pointer rounded-[20px] transition-all duration-300 border ${isOpen
                      ? 'bg-gradient-to-r from-[#1C5DE1] to-[#1666DF] border-transparent shadow-lg text-white p-7'
                      : 'bg-white border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-6 hover:border-[#DFDFDF] border-[#DFDFDF] hover:shadow-[0_5px_15px_rgba(0,0,0,0.04)] text-[#07143F]'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className={`font-['Poppins'] text-[15px] lg:text-[14px] font-bold leading-relaxed ${isOpen ? 'text-white' : 'text-[#1B2640]'}`}>
                        {faq.question}
                      </h4>
                      <div className="flex-shrink-0">
                        {isOpen ? <FiChevronUp className="w-5 h-5 opacity-80" /> : <FiChevronDown className="w-5 h-5 text-gray-400" />}
                      </div>
                    </div>
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-white/20">
                        <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '13px', color: '#FFFFFF' }}>
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-4">
              {displayRightFaqs.map((faq, index) => {
                const isOpen = openFaq === faq.question;
                return (
                  <div
                    key={index}
                    onClick={() => handleToggleFaq(faq.question)}
                    className={`cursor-pointer rounded-[20px] transition-all duration-300 border ${isOpen
                      ? 'bg-gradient-to-r from-[#1C5DE1] to-[#1666DF] border-transparent shadow-lg text-white p-7'
                      : 'bg-white border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-6 hover:border-[#DFDFDF] border-[#DFDFDF] hover:shadow-[0_5px_15px_rgba(0,0,0,0.04)] text-[#07143F]'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className={`font-['Poppins'] text-[14px] lg:text-[14px] font-bold leading-relaxed ${isOpen ? 'text-white' : 'text-[#1B2640]'}`}>
                        {faq.question}
                      </h4>
                      <div className="flex-shrink-0">
                        {isOpen ? <FiChevronUp className="w-5 h-5 opacity-80" /> : <FiChevronDown className="w-5 h-5 text-gray-400" />}
                      </div>
                    </div>
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-white/20">
                        <p className="text-[13px] leading-relaxed text-white/90">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Contact CTA Section */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pb-20">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-10">

            {/* Left Content */}
            <div className="w-full lg:w-1/3">
              <div className="inline-flex items-center justify-center bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-6">
                <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontStyle: 'Bold', fontSize: '9px', color: '#1862E0' }}>STILL HAVING QUESTIONS</span>
              </div>
              <h2 style={{ fontFamily: 'Poppins', color: '#000000' }} className="font-semibold text-[20px] sm:text-[22px] md:text-[22px] lg:text-[24px] xl:text-[25px] 2xl:text-[28px]">
                We're Here to <span className="text-[#1862E0]">Help You</span>
              </h2>
              <p style={{ fontFamily: 'Poppins', color: '#68758C' }} className="font-normal text-[11px] sm:text-[12px] md:text-[12px] lg:text-[13px] xl:text-[13px] 2xl:text-[14px] mb-[15px]">
                Our support team is always ready to assist you with any questions or concerns.
              </p>
              <Link to="/contact" className="bg-[#00A651] text-white px-6 py-3 rounded-xl text-[13px] font-medium inline-flex items-center justify-center gap-2 hover:bg-green-600 transition-colors shadow-md">
                Contact Support <FaChevronRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Right Cards */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">

              <div className="py-8 md:py-4 pr-4 xl:pr-6 flex flex-col items-start hover:opacity-80 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-6">
                  <BsChatText className="text-[#00A651] w-5 h-5" />
                </div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: 'Medium', fontSize: '15px', color: '#1B2640' }}>Live Chat</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#68758C' }} className="mb-6 flex-grow">Chat with our support team in real-time</p>
                <button className="text-[12px] font-semibold text-[#00A651] flex items-center gap-1.5 hover:gap-2 transition-all">
                  Start Chat <FaChevronRight className="w-2.5 h-2.5" />
                </button>
              </div>

              <div className="py-8 md:py-4 md:px-4 xl:px-6 flex flex-col items-start hover:opacity-80 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-6">
                  <HiOutlineMail className="text-[#1854CF] w-6 h-6" />
                </div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: 'Medium', fontSize: '15px', color: '#1B2640' }}>Email Us</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#68758C' }} className="mb-6 flex-grow">Drop us an email and we'll get back soon</p>
                <a href="mailto:info@swipengrow.com" className="text-[12px] font-semibold text-[#1854CF] flex items-center gap-1.5 hover:gap-2 transition-all">
                  info@swipengrow.com <FaChevronRight className="w-2.5 h-2.5" />
                </a>
              </div>

              <div className="py-8 md:py-4 md:px-4 xl:px-6 flex flex-col items-start hover:opacity-80 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-6">
                  <FiPhoneCall className="text-[#00A651] w-5 h-5" />
                </div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: 'Medium', fontSize: '15px', color: '#1B2640' }}>Call Us</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#68758C' }} className="mb-6 flex-grow">Mon - Sat, 9 AM - 7 PM</p>
                <a href="tel:+919000012146" className="text-[12px] font-semibold text-[#1854CF] flex items-center gap-1.5 hover:gap-2 transition-all">
                  +91 90000 12146 <FaChevronRight className="w-2.5 h-2.5" />
                </a>
              </div>

              <div className="py-8 md:py-4 md:pl-4 xl:pl-6 flex flex-col items-start hover:opacity-80 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-6">
                  <BsWhatsapp className="text-[#25D366] w-5 h-5" />
                </div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 500, fontStyle: 'Medium', fontSize: '15px', color: '#1B2640' }}>WhatsApp</h4>
                <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#68758C' }} className="mb-6 flex-grow">Message us on WhatsApp</p>
                <a href="https://wa.me/919000012146" target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold text-[#25D366] flex items-center gap-1.5 hover:gap-2 transition-all">
                  Chat Now <FaChevronRight className="w-2.5 h-2.5" />
                </a>
              </div>

            </div>
          </div>
        </div>

        <Container />

      </div>

      <Footer />
    </div>
  );
};

export default FaqPage;
