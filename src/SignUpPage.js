import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import swipeLogo from './assets/Logo.png';
import clientsImg from './assets/Clients.png';
import LoginBackground from './LoginBackground';
import Navbar from './Navbar';

export default function SignUpPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="relative min-h-screen w-full bg-white font-sans overflow-hidden flex flex-col items-center justify-center py-24">

            <LoginBackground />

            <Navbar />

            {/* ── Main Layout Wrapper ── */}
            <div className="relative w-full max-w-[1000px] flex justify-center items-center h-full z-10">

                <div className="flex flex-col items-center z-20">

                    <div
                        className="backdrop-blur-md flex flex-col items-center relative mt-5"
                        style={{
                            width: '400px',
                            borderRadius: '24px',
                            boxShadow: '0px 0px 0px rgba(0,0,0,0.04)',
                            padding: '48px 48px',
                            gap: '24px',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Gradient Border */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                borderRadius: 'inherit',
                                padding: '0.6px',
                                background: 'linear-gradient(to bottom, #000000 0%, transparent 100%)',
                                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                WebkitMaskComposite: 'xor',
                                maskComposite: 'exclude',
                            }}
                        />

                        {/* Heading */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                            <h2
                                style={{ fontFamily: "'Google Sans Flex'", fontWeight: 500, fontSize: '26px', color: '#000000', fontStyle: 'medium', lineHeight: '100%', letterSpacing: '0%' }}
                            >
                                Create your account
                            </h2>
                            <p
                                style={{ color: '#00000080', fontFamily: "'Google Sans Flex'", fontWeight: 500, fontSize: '12px', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'medium', textAlign: 'center' }}
                            >
                                Join thousands of investors building a secure <br /> financial future with SwipeNGrow.
                            </p>
                        </div>

                        {/* Form */}
                        <form className="flex flex-col w-full" style={{ gap: '14px' }}>
                            {/* Email */}
                            <div className="flex flex-col w-full" style={{ gap: '6px' }}>
                                <label
                                    style={{ fontFamily: "'Google Sans Flex'", fontWeight: 300, fontSize: '11px', color: '#000000', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'light' }}
                                >Email Address</label>
                                <input
                                    type="email"
                                    placeholder="name@gmail.com"
                                    style={{
                                        width: '100%',
                                        padding: '10px 14px',
                                        borderRadius: '10px',
                                        border: '1px solid #D1D5DB',
                                        fontSize: '12px',
                                        color: '#1F2937',
                                        background: '#fff',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                    }}
                                />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col w-full" style={{ gap: '6px' }}>
                                <label style={{ fontFamily: "'Google Sans Flex'", fontWeight: 300, fontSize: '11px', color: '#000000', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'light' }}>Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••••"
                                        style={{
                                            width: '100%',
                                            padding: '10px 40px 10px 14px',
                                            borderRadius: '10px',
                                            border: '1px solid #D1D5DB',
                                            fontSize: '12px',
                                            color: '#1F2937',
                                            background: '#fff',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[8px] text-gray-400 hover:text-gray-600">
                                        <EyeIcon isVisible={showPassword} />
                                    </button>
                                </div>
                            </div>

                            {/* Re-enter Password */}
                            <div className="flex flex-col w-full" style={{ gap: '6px' }}>
                                <label style={{ fontFamily: "'Google Sans Flex'", fontWeight: 300, fontSize: '11px', color: '#000000', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'light' }}>Re enter Password</label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        placeholder="••••••••••"
                                        style={{
                                            width: '100%',
                                            padding: '10px 40px 10px 14px',
                                            borderRadius: '10px',
                                            border: '1px solid #D1D5DB',
                                            fontSize: '12px',
                                            color: '#1F2937',
                                            background: '#fff',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-[8px] text-gray-400 hover:text-gray-600">
                                        <EyeIcon isVisible={showConfirmPassword} />
                                    </button>
                                </div>
                            </div>

                            {/* Terms Checkbox */}
                            <div className="flex items-start gap-2 mt-1">
                                <input type="checkbox" className="mt-[2px]" />
                                <p
                                    style={{ fontFamily: "'Google Sans Flex'", fontWeight: 200, fontSize: '11px', color: '#00000080', lineHeight: '14px', letterSpacing: '0%', fontStyle: 'ExtraLight' }}>
                                    By creating an account, I agree to the{' '}
                                    <a href="#" style={{ fontFamily: "'Google Sans Flex'", fontWeight: 500, fontSize: '11px', color: '#346ef6', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'ExtraLight' }}>Terms of service</a> and{' '}
                                    <a href="#" style={{ fontFamily: "'Google Sans Flex'", fontWeight: 500, fontSize: '11px', color: '#346ef6', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'ExtraLight' }}>Privacy policy</a>
                                </p>
                            </div>

                            {/* Create Account Button */}
                            <button
                                type="submit"
                                style={{
                                    width: '100%',
                                    background: '#0044FF',
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: '13px',
                                    padding: '12px',
                                    borderRadius: '10px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    marginTop: '4px',
                                    fontFamily: 'Google Sans Flex"',
                                    fontStyle: 'medium',
                                    LetterSpacing: '0%',
                                    HorizontalAlignment: 'center',
                                }}
                            >
                                Create Account
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="flex items-center w-full gap-3">
                            <div className="flex-1 h-[1px] bg-[#00000040]" />
                            <span style={{
                                fontFamily: 'Inter', fontWeight: 600, fontSize: '11px', color: '#00000040', lineHeight: '100%', letterSpacing: '0%', fontStyle: 'Semi Bold', textAlign: 'center'
                            }}>or continue with</span>
                            <div className="flex-1 h-[1px] bg-[#00000040]" />
                        </div>

                        {/* Google Login */}
                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-2 border border-gray-200 rounded-[10px] py-2.5 text-[12px] font-semibold text-[#000000] hover:bg-gray-50 transition-colors font-['Google Sans Flex']"
                        >
                            <GoogleIcon />
                            Log in With Google
                        </button>

                        {/* Sign In */}
                        <p style={{ fontFamily: 'Roboto', fontWeight: 300, fontSize: '11px', color: '#000000', lineHeight: '23px', letterSpacing: '0%', fontStyle: 'Light' }}>
                            Already have an account?{' '}
                            <Link to="/login" className="text-blue-500 font-semibold hover:underline">Sign In</Link>
                        </p>
                    </div>

                    {/* Happy Clients (Outside Form) */}
                    <div className="flex items-center justify-center mix-blend-multiply mt-4">
                        <img src={clientsImg} alt="Happy clients" className="h-[48px] w-auto object-contain" />
                    </div>

                </div>

                {/* ── Floating Badge: Secure & Trusted (Left) ── */}
                <div className="hidden lg:flex absolute top-[45%] -translate-y-1/2 left-[60px] items-center gap-4 w-max">
                    <div className="relative w-[40px] h-[40px] rounded-[14px] flex items-center justify-center shrink-0">
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                borderRadius: 'inherit',
                                padding: '1px',
                                background: 'linear-gradient(135deg, #FFFFFF 10%, #000000 100%)',
                                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                WebkitMaskComposite: 'xor',
                                maskComposite: 'exclude',
                            }}
                        />
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            {/* Shield */}
                            <path
                                d="M12 2L4.5 5V11C4.5 16.25 7.8 20.85 12 22C16.2 20.85 19.5 16.25 19.5 11V5L12 2Z"
                                fill="#10B759"
                            />

                            {/* Check Mark */}
                            <path
                                d="M9.5 12L11.2 13.7L15 9.9"
                                stroke="white"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p style={{ font: 'Poppins', fontWeight: 400, fontSize: '13px', color: '#000000', fontStyle: 'Regular', lineHeight: '100%', letterSpacing: '0%', HorizontalAlignment: 'center', verticalAlignment: 'middle' }}>Secure & Trusted</p>
                        <p style={{ font: 'Poppins', fontWeight: 275, fontSize: '11px', color: '#000000', fontStyle: 'ExtraLight', lineHeight: '100%', letterSpacing: '0%', HorizontalAlignment: 'center', verticalAlignment: 'middle' }}>Bank-level security for peace of mind</p>
                    </div>
                </div>

                {/* ── Floating Badge: Fast & Easy (Right) ── */}
                {/* ── Floating Badge & Text (Right) ── */}
                <div className="hidden lg:flex absolute top-[35%] -translate-y-1/2 right-[60px] flex-col gap-6 w-max">
                    {/* Fast & Easy Badge */}
                    <div className="flex items-center gap-4">
                        <div className="relative w-[40px] h-[40px] rounded-[14px] flex items-center justify-center shrink-0">
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    borderRadius: 'inherit',
                                    padding: '1px',
                                    background: 'linear-gradient(135deg, #FFFFFF 29%, #000000 100%)',
                                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                    WebkitMaskComposite: 'xor',
                                    maskComposite: 'exclude',
                                }}
                            />
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <defs>
                                    <linearGradient id="lightningGradient" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#F8C84A" />
                                        <stop offset="100%" stopColor="#F5A623" />
                                    </linearGradient>
                                </defs>

                                <path
                                    d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"
                                    fill="url(#lightningGradient)"
                                />
                            </svg>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p style={{ font: 'Poppins', fontWeight: 400, fontSize: '13px', color: '#000000', fontStyle: 'Regular', lineHeight: '100%', letterSpacing: '0%', HorizontalAlignment: 'center', verticalAlignment: 'middle' }}>Fast & Easy</p>
                            <p style={{ font: 'Poppins', fontWeight: 300, fontSize: '11px', color: '#000000', fontStyle: 'Light', lineHeight: '100%', letterSpacing: '0%', HorizontalAlignment: 'center', verticalAlignment: 'middle' }}>Invest, track & grow effortlessly</p>
                        </div>
                    </div>

                    {/* Large Typography */}
                    <h3 style={{ font: 'Poppins', fontWeight: 500, fontSize: '28px', color: '#00000033', fontStyle: 'Medium', lineHeight: '35px', letterSpacing: '-1%', verticalAlignment: 'Middle' }}>
                        Start Growing <br />
                        Your <span style={{ font: 'Poppins', fontWeight: 500, fontSize: '28px', color: '#0DB561', fontStyle: 'Medium', lineHeight: '35px', letterSpacing: '-1%', verticalAlignment: 'Middle' }}>Wealth</span> <br />
                        Today
                    </h3>
                </div>

            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 w-full">
                {/* Legal Links */}
                <div className="text-[11px] font-light text-[#000000] flex gap-3 mt-2 font=['Roboto']">
                    <a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a>
                    <span>|</span>
                    <a href="#" className="hover:text-gray-800 transition-colors">Terms & Conditions</a>
                </div>

                {/* Copyright */}
                <p className="text-[8.5px] text-[#020202] font-['Roboto'] font-light">
                    © Copyright 2026 - SwipeNGrow Private Limited. All Right Reserved.
                </p>
            </div>

        </div>
    );
}

/* ── Small reusable icons ── */
function EyeIcon({ isVisible }) {
    if (isVisible) {
        return (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        );
    }
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
    );
}

function GoogleIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.85A11 11 0 0012 23z" />
            <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 010-4.2V7.05H2.18a11 11 0 000 9.9l3.66-2.85z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 00-9.82 6.05l3.66 2.85C6.71 7.31 9.14 5.38 12 5.38z" />
        </svg>
    );
}