import React from 'react';
import swipeLogo from './assets/SwipeLogo.png';
import chartImg from './assets/chart.jpeg';
import clientsImg from './assets/Clients.jpeg';

export default function LoginPage() {
  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-white font-sans flex flex-col" style={{ padding: '16px' }}>

      {/* ── Go back ── */}
      <div className="shrink-0 mb-2">
        <button className="flex items-center gap-1.5 text-[#1B5E20] text-[13px] font-semibold hover:opacity-75 transition-opacity">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="#1B5E20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Go back
        </button>
      </div>

      {/* ── Main content row ── */}
      <div className="flex flex-1 items-center min-h-0" style={{ gap: '1px' }}>

        {/* ── LEFT: Logo + Login Form ── */}
        <div className="flex flex-col items-start shrink-0" style={{ gap: '8px', padding: '0 16px' }}>

          {/* Logo */}
          <img src={swipeLogo} alt="SwipeNGrow" className="w-[160px] h-auto object-contain" />

          {/* ── Form Card ── */}
          <div
            className="bg-white flex flex-col items-center"
            style={{
              width: '344px',
              borderRadius: '16px',
              border: '1px solid #E5E7EB',
              boxShadow: '0px 4px 24px rgba(0,0,0,0.08)',
              padding: '32px 40px',
              gap: '20px',
              boxSizing: 'border-box',
            }}
          >
            {/* Heading */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <h2 className="text-[20px] font-bold text-gray-900 leading-tight">Welcome Back !</h2>
              <p className="text-[12px] text-gray-500">Login to your account</p>
            </div>

            {/* Form fields */}
            <form className="flex flex-col w-full" style={{ gap: '12px' }}>

              {/* Email */}
              <div className="flex flex-col w-full" style={{ gap: '5px' }}>
                <label className="text-[11px] font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  defaultValue="revan@gmail.com"
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid #60A5FA',
                    fontSize: '12px',
                    color: '#1F2937',
                    background: '#fff',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Password */}
              <div className="flex flex-col w-full" style={{ gap: '5px' }}>
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-semibold text-gray-700">Password</label>
                  <a href="#" className="text-[11px] text-blue-500 font-medium hover:underline">Forgot ?</a>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter your password"
                    style={{
                      width: '100%',
                      padding: '9px 36px 9px 12px',
                      borderRadius: '10px',
                      border: '1px solid #D1D5DB',
                      fontSize: '12px',
                      color: '#1F2937',
                      background: '#fff',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  {/* Eye icon vector */}
                  <button type="button" className="absolute right-2.5 top-[7px] text-gray-400 hover:text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: '#1877F2',
                  color: '#fff',
                  fontWeight: '600',
                  fontSize: '13px',
                  padding: '10px',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: '4px',
                }}
              >
                Login now
              </button>
            </form>

            {/* Sign Up */}
            <p className="text-[11px] text-gray-400 text-center">
              Don't Have An Account ?{' '}
              <a href="#" className="text-blue-500 font-semibold hover:underline">Sign Up</a>
            </p>

            {/* Terms */}
            <p className="text-[8.5px] text-gray-400 text-center leading-relaxed" style={{ padding: '0 4px' }}>
              By signing in, you agree to our{' '}
              <a href="#" className="text-blue-500">Terms of Service</a> and{' '}
              <a href="#" className="text-blue-500">Privacy Policy</a>. Your investments are subject
              to market risks. Please read all scheme-related documents carefully before investing.
            </p>
          </div>
        </div>

        {/* ── Vector 335: Vertical gradient divider ── */}
        <div
          className="shrink-0 self-stretch"
          style={{
            width: '1px',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.85) 50%, rgba(102,102,102,0.06) 100%)',
          }}
        />

        {/* ── CENTER: Daily Return + Features ── */}
        <div className="flex flex-col shrink-0" style={{ width: '240px', gap: '20px', padding: '0 24px' }}>

          {/* Daily Return Card */}
          <div
            style={{
              background: '#fff',
              borderRadius: '16px',
              border: '1px solid #F3F4F6',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.07)',
              padding: '16px 18px',
            }}
          >
            <p className="text-[11px] font-semibold text-gray-600 mb-1">Daily Return</p>
            <div className="flex items-center gap-2">
              <span className="text-[26px] font-extrabold text-gray-900">₹750.00</span>
              <div
                className="flex items-center justify-center rounded-full"
                style={{ width: '30px', height: '30px', border: '2px solid #7DC820' }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7DC820" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                </svg>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 mt-1">Credited Every Day</p>
          </div>

          {/* Secure & Trusted */}
          <div className="flex items-start" style={{ gap: '10px' }}>
            <div
              className="flex items-center justify-center shrink-0"
              style={{ width: '34px', height: '34px', borderRadius: '10px', border: '1px solid #F3F4F6', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#22C55E">
                <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-[12px] font-bold text-gray-800">Secure & Trusted</p>
              <p className="text-[10px] text-gray-400">Bank-level security for peace of mind</p>
            </div>
          </div>

          {/* Fast & Easy */}
          <div className="flex items-start" style={{ gap: '10px' }}>
            <div
              className="flex items-center justify-center shrink-0"
              style={{ width: '34px', height: '34px', borderRadius: '10px', border: '1px solid #F3F4F6', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B">
                <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-[12px] font-bold text-gray-800">Fast & Easy</p>
              <p className="text-[10px] text-gray-400">Invest, track & grow effortlessly</p>
            </div>
          </div>

          {/* Join text */}
          <p className="text-[9.5px] text-gray-400 leading-relaxed">
            Join thousands of investors building a secure financial<br />future with Swipengrow.
          </p>
        </div>

        {/* ── RIGHT: Chart + Clients ── */}
        <div className="flex flex-col items-center flex-1 min-w-0" style={{ gap: '12px', padding: '0 16px' }}>
          <img src={chartImg} alt="Growth Chart" className="w-[220px] h-auto object-contain" />
          <img src={clientsImg} alt="Happy clients" className="h-8 w-auto object-contain" />
        </div>

      </div>

      {/* ── Footer ── */}
      <div
        className="flex justify-end items-center shrink-0"
        style={{ gap: '16px', padding: '8px 0 0', fontSize: '11px', color: '#9CA3AF' }}
      >
        <div className="flex items-center" style={{ gap: '12px' }}>
          {['Terms', 'Privacy', 'Docs', 'Helps'].map((item, i, arr) => (
            <React.Fragment key={item}>
              <a href="#" className="hover:text-gray-600 transition-colors">{item}</a>
              {i < arr.length - 1 && <span style={{ color: '#E5E7EB' }}>•</span>}
            </React.Fragment>
          ))}
        </div>
        <button
          className="flex items-center hover:bg-gray-50 transition-colors"
          style={{ gap: '4px', border: '1px solid #E5E7EB', borderRadius: '999px', padding: '4px 10px' }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
          </svg>
          <span>English</span>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
      </div>

    </div>
  );
}

