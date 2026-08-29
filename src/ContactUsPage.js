import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import LoginBackground from './LoginBackground';
import contactUiImg from './assets/contact us page ui.png';
import { FiHeadphones, FiUsers, FiPhone, FiMail, FiMapPin, FiBriefcase, FiCalendar, FiLock, FiUser, FiPieChart, FiShield, FiBookOpen } from 'react-icons/fi';
import { BsShieldCheck } from 'react-icons/bs';
import { FaChevronRight } from 'react-icons/fa';
import GreenShield from './assets/greenshield.png'

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] font-['Poppins'] overflow-x-hidden relative">
      <Navbar />

      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <LoginBackground hideShield={true} />
      </div>

      <div className="relative z-10 pt-[120px] lg:pt-[120px] px-6 lg:px-16 max-w-[1400px] mx-auto pb-10">

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4 bg-[#F0F6FF] rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-[#08A86B]"></div>
              <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontStyle: 'Bold', fontSize: '10px', color: '#68738A' }}>CONTACT US</span>
            </div>

            <h1 className="text-4xl lg:text-[46px] lg:leading-[50px] font-medium text-black mt-2">
              We're Here to Help<br className="hidden sm:block" />You <span className="text-[#00A651]">Grow Smarter</span>
            </h1>

            <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#000000' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px] leading-relaxed max-w-[450px] mb-10 mt-6 lg:mt-8">
              Have questions or need guidance? Our team is ready to help you with the best investment solutions for your goals.
            </p>

            <div className="flex flex-wrap gap-8 items-start">
              <div className="flex gap-3 max-w-[160px]">
                <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-gray-100">
                  <FiHeadphones className="text-[#00A651] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#07143F' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">Quick Support</h4>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A' }} className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px]">Dedicated and reliable assistance.</p>
                </div>
              </div>

              <div className="flex gap-3 max-w-[160px]">
                <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-gray-100">
                  <BsShieldCheck className="text-[#23489F] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#07143F' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">Secure & Trusted</h4>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A' }} className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px]">Your information is safe with us.</p>
                </div>
              </div>

              <div className="flex gap-3 max-w-[160px]">
                <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-gray-100">
                  <FiUsers className="text-[#00A651] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#07143F' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">Expert Guidance</h4>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A' }} className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] xl:text-[13px] 2xl:text-[13px]">Talk to our investment specialists.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image/Illustration */}
          <div className="w-full lg:w-1/2 flex justify-end relative lg:mt-10">
            <div className="relative w-full max-w-[677px] h-auto aspect-[677/451] rounded-2xl overflow-hidden border-2 border-blue-100/50 shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-white/50 backdrop-blur-sm p-4">
              {/* Using contact us page ui.png per user's request */}
              <img src={contactUiImg} alt="Contact Hero" className="w-full h-full object-contain rounded-xl" />
            </div>
          </div>
        </div>

        {/* Forms Section */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mt-20 relative z-20">

          {/* Left: Get In Touch */}
          <div
            className="w-full lg:w-[40%] rounded-3xl p-8 lg:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] flex flex-col relative"
            style={{
              border: '1px solid transparent',
              background: 'linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(120deg, #000000 0%, #ffffff 100%) border-box'
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-7 rounded bg-green-50 flex items-center justify-center">
                <FiMessageSquareIcon />
              </div>
              <h2 style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '20px', color: '#07143F' }}>Get in Touch</h2>
            </div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A', marginBottom: '13px' }} className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] xl:text-[15px] 2xl:text-[16px]">Reach out to us through any of the following channels.</p>

            <div className="flex flex-col gap-6 flex-grow mt-10">

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#E9F7F1] flex items-center justify-center shrink-0">
                  <FiPhone className="text-[#1854CF] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', color: '#07143F' }} className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">Phone</h4>
                  <a href="tel:+919000012146" style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', color: '#1854CF', marginTop: '5px', display: 'block' }} className="hover:underline text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">+91 9000012146</a>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', color: '#69748A', marginTop: '5px' }} className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px]">Available 24/7</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F6F9FF] flex items-center justify-center shrink-0">
                  <FiMail className="text-[#23489F] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', color: '#07143F' }} className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">Email</h4>
                  <a href="mailto:info@swipengrow.com" style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#1854CF', marginTop: '5px', display: 'block' }} className="hover:underline text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">info@swipengrow.com</a>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A', marginTop: '5px' }} className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[14px]">We reply within 24 hours</p>
                </div>
              </div>

              {/* Office Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F6F9FF] flex items-center justify-center shrink-0">
                  <FiMapPin className="text-[#23489F] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', color: '#07143F' }} className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">Office Address</h4>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A', marginTop: '5px' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
                    SwipeNGrow Private Limited Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>

              {/* Business Inquiries */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F6F9FF] flex items-center justify-center shrink-0">
                  <FiBriefcase className="text-[#23489F] w-4 h-4" />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'SemiBold', color: '#07143F' }} className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">Business Inquiries</h4>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A', marginTop: '5px' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">partner@swipengrow.com</p>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#69748A', marginTop: '5px' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">For partnerships and corporate enquiries.</p>
                </div>
              </div>

            </div>

            <a href="tel:+919000012146" className="mt-8 w-full border border-[#00A651] bg-white text-[#00A651] hover:bg-green-50 transition-colors py-3.5 rounded-xl flex items-center justify-center gap-2 text-[14px] font-semibold">
              <FiCalendar className="w-4 h-4" />
              Schedule a Call
            </a>
          </div>

          {/* Right: Send Us a Message */}
          <div
            className="w-full lg:w-[60%] rounded-3xl p-8 lg:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] flex flex-col relative"
            style={{
              border: '1px solid transparent',
              background: 'linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(120deg, #000000 0%, #ffffff 100%) border-box'
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-7 rounded bg-green-50 flex items-center justify-center">
                <FiMailIcon />
              </div>
              <h2 style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '20px', color: '#07143F' }}>Send Us a Message</h2>
            </div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', color: '#68738A', marginBottom: '27px' }} className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] xl:text-[16px] 2xl:text-[16px]">Fill out the form below and our team will get back to you shortly.</p>

            <form className="flex flex-col gap-5 flex-grow" onSubmit={(e) => {
              e.preventDefault();
              const name = e.target.name.value;
              const email = e.target.email.value;
              const phone = e.target.phone.value;
              const subject = e.target.subject.options[e.target.subject.selectedIndex].text;
              const message = e.target.message.value;

              const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0AMessage:%0D%0A${message}`;
              window.location.href = `mailto:kharika4210@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', fontSize: '12px', color: '#07143F' }}>Your Full Name</label>
                  <input type="text" name="name" required placeholder="Enter your full name" className="px-4 py-3.5 bg-[#FCFCFD] border border-gray-200 rounded-xl text-[13px] outline-none focus:border-blue-300 font-['Inter']" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', fontSize: '12px', color: '#07143F' }}>Your Email</label>
                  <input type="email" name="email" required placeholder="Enter your email" className="px-4 py-3.5 bg-[#FCFCFD] border border-gray-200 rounded-xl text-[13px] outline-none focus:border-blue-300 font-['Inter']" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', fontSize: '12px', color: '#07143F' }}>Phone Number</label>
                  <input type="tel" name="phone" placeholder="Enter your phone number" className="px-4 py-3.5 bg-[#FCFCFD] border border-gray-200 rounded-xl text-[13px] outline-none focus:border-blue-300 font-['Inter']" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', fontSize: '12px', color: '#07143F' }}>Subject</label>
                  <select name="subject" required defaultValue="" className="px-4 py-3.5 bg-[#FCFCFD] border border-gray-200 rounded-xl text-[13px] outline-none focus:border-blue-300 font-['Inter'] text-black appearance-none">
                    <option value="" disabled className="text-gray-400">Choose a subject</option>
                    <option value="investment" className="text-black">Investment Queries</option>
                    <option value="support" className="text-black">Technical Support</option>
                    <option value="partnership" className="text-black">Partnership</option>
                    <option value="other" className="text-black">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 h-full">
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', fontSize: '12px', color: '#07143F' }}>Message</label>
                <textarea name="message" required placeholder="Type your message here..." className="px-4 py-3.5 bg-[#FCFCFD] border border-gray-200 rounded-xl text-[13px] outline-none focus:border-blue-300 font-['Inter'] resize-none h-32 md:h-full min-h-[120px]"></textarea>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <FiLock className="text-gray-400 w-3.5 h-3.5" />
                <span style={{ fontFamily: 'Poppins', fontWeight: 400, fontStyle: 'Regular', fontSize: '11px', color: '#68738A' }}>Your information is secure and confidential.</span>
              </div>

              <button type="submit" className="mt-4 w-full bg-gradient-to-r from-[#0757D9] via-[#00A3C7] to-[#08A86B] text-white py-4 rounded-xl flex items-center justify-center gap-2 text-[14px] font-semibold hover:shadow-lg transition-all">
                Send Message
                <FaChevronRight className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 relative w-full h-[320px] rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 z-20">
          <iframe
            src="https://maps.google.com/maps?q=Mumbai&hl=en&z=12&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mumbai Map"
          ></iframe>

          <div className="absolute top-4 left-4 right-4 md:right-auto md:top-8 md:left-8 bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl border border-white md:max-w-[280px]">
            <h3 className="text-[#23489F] font-semibold text-[15px]">Our Location</h3>
            <p className="text-[11px] text-gray-500 mb-4 font-['Inter']">Visit us at our office.</p>

            <h4 className="text-[13px] font-semibold text-black">SwipeNGrow Private Limited</h4>
            <p className="text-[11px] text-gray-600 mt-1 font-['Inter'] leading-relaxed mb-5">
              Mumbai, Maharashtra, India
            </p>

            <a href="https://www.google.com/maps?q=Mumbai" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto bg-[#23489F] text-white py-3 md:py-2 px-5 rounded-lg text-[12px] md:text-[11px] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#1a387e] transition-colors">
              Get Directions
              <FaChevronRight className="w-2 h-2" />
            </a>
          </div>
        </div>

        {/* Why Reach Out Section */}
        <div className="mt-24 flex flex-col items-center z-20 relative">
          <div className="inline-flex items-center gap-2 bg-[#F3F4F6] text-[10px] font-medium px-4 py-1.5 rounded-full mb-6 border border-white/50 shadow-sm">
            <img src={GreenShield} alt="Shield icon" className='w-4 h-4' />
            <span style={{ fontFamily: 'Poppins', fontWeight: 300, fontStyle: 'Light', color: '#000000' }} className="text-[12px] sm:text-[13px] md:text-[14px]">Why Contact Us</span>
          </div>

          <h2 className="text-3xl lg:text-[36px] font-medium text-black mb-10 lg:mb-12 text-center">
            Why Reach Out to <span className="text-[#23489F]">SwipeN</span><span className="text-[#00A651]">Grow</span>?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {/* Card 1 */}
            <div
              className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all relative"
              style={{
                border: '1px solid transparent',
                background: 'linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(180deg, #ffffff 0%, #000000 100%) border-box'
              }}
            >
              <div className="w-14 h-14 rounded-full bg-[#F0F4FF] flex items-center justify-center mb-6">
                <div className="w-10 h-10 rounded-full bg-[#23489F] flex items-center justify-center">
                  <FiUser className="text-white w-4 h-4" />
                </div>
              </div>
              <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', color: '#000000', marginBottom: '10px' }} className="text-[15px] sm:text-[16px] md:text-[17px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">Personalized Guidance</h3>
              <p style={{ fontFamily: 'Poppins', fontWeight: 300, fontStyle: 'Light', color: '#000000' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
                Get customized investment advice tailored to your goals.
              </p>
            </div>

            {/* Card 2 */}
            <div
              className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all relative"
              style={{
                border: '1px solid transparent',
                background: 'linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(180deg, #ffffff 0%, #000000 100%) border-box'
              }}
            >
              <div className="w-14 h-14 rounded-full bg-[#E6F8EF] flex items-center justify-center mb-6">
                <div className="w-10 h-10 rounded-full bg-[#00A651] flex items-center justify-center">
                  <FiPieChart className="text-white w-4 h-4" />
                </div>
              </div>
              <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', color: '#000000', marginBottom: '10px' }} className="text-[15px] sm:text-[16px] md:text-[17px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">Plan Recommendations</h3>
              <p style={{ fontFamily: 'Poppins', fontWeight: 300, fontStyle: 'Light', color: '#000000' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
                Find the best investment plan that suits your needs.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all relative"
              style={{
                border: '1px solid transparent',
                background: 'linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(180deg, #ffffff 0%, #000000 100%) border-box'
              }}
            >
              <div className="w-14 h-14 rounded-full bg-[#F0F4FF] flex items-center justify-center mb-6">
                <div className="w-10 h-10 rounded-full bg-[#23489F] flex items-center justify-center">
                  <FiShield className="text-white w-4 h-4" />
                </div>
              </div>
              <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', color: '#000000', marginBottom: '10px' }} className="text-[15px] sm:text-[16px] md:text-[17px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">Account & Support</h3>
              <p style={{ fontFamily: 'Poppins', fontWeight: 300, fontStyle: 'Light', color: '#000000' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
                Help with your account, plans, or transactions.
              </p>
            </div>

            {/* Card 4 */}
            <div
              className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all relative"
              style={{
                border: '1px solid transparent',
                background: 'linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(180deg, #ffffff 0%, #000000 100%) border-box'
              }}
            >
              <div className="w-14 h-14 rounded-full bg-[#E6F8EF] flex items-center justify-center mb-6">
                <div className="w-10 h-10 rounded-full bg-[#00A651] flex items-center justify-center">
                  <FiBookOpen className="text-white w-4 h-4" />
                </div>
              </div>
              <h3 style={{ fontFamily: 'Poppins', fontWeight: 600, fontStyle: 'Semibold', color: '#000000', marginBottom: '10px' }} className="text-[15px] sm:text-[16px] md:text-[17px] lg:text-[17px] xl:text-[18px] 2xl:text-[18px]">Learn & Grow</h3>
              <p style={{ fontFamily: 'Poppins', fontWeight: 300, fontStyle: 'Light', color: '#000000' }} className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[15px] 2xl:text-[15px]">
                Know more about investing and wealth-building opportunities.
              </p>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}

// Inline component helpers for specific icons in titles
function FiMessageSquareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  );
}

function FiMailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  );
}
