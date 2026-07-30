import React from 'react';
import stormImg from './assets/storm.png';
import swipe1Img from './assets/swipe1.jpeg';
import swipe2Img from './assets/swipe2.jpeg';
import shieldImg from './assets/shield.png';

export default function LoginBackground() {
  return (
    <>
      {/* ── Background Elements ── */}
      {/* Left side green glow */}
      <div className="absolute top-[10%] left-[-30%] w-[50vw] h-[80vh] bg-[#00A651]/45 rounded-full blur-[130px] opacity-60 pointer-events-none" />

      {/* Right side blue glow */}
      <div className="absolute bottom-[0%] right-[-30%] w-[50vw] h-[80vh] bg-[#BFDBFE] rounded-full blur-[130px] opacity-60 pointer-events-none" />

      {/* Right side green glow (Ellipse 3) */}
      <div className="absolute top-[15%] right-[-10%] w-[400px] h-[400px] bg-[#00A651] rounded-full blur-[140px] opacity-40 pointer-events-none" />

      <img
        src={swipe1Img}
        alt=""
        className="absolute object-contain pointer-events-none opacity-90"
        style={{
          width: '407px',
          height: '316px',
          top: '140px',
          left: '-95px',
          transform: 'rotate(1.88deg)',
          mixBlendMode: 'multiply',
          filter: 'contrast(1.1) brightness(1.1)'
        }}
      />
      <img
        src={swipe2Img}
        alt=""
        className="absolute bottom-[-5%] right-[-5%] w-[45vw] min-w-[500px] h-auto object-contain pointer-events-none opacity-90"
        style={{
          width: '407px',
          height: '316px',
          bottom: '150px',
          right: '-130px',
          transform: 'rotate(1.88deg)',
          mixBlendMode: 'multiply',
          filter: 'contrast(1.1) brightness(1.1)'
        }}
      />

      {/* Decorative Icons */}
      <img
        src={stormImg}
        alt="Decorative lightning"
        className="absolute top-[18%] left-[20%] w-18 h-16 object-contain opacity-30 pointer-events-none rotate-[12deg]"
      />
      <img
        src={shieldImg}
        alt="Decorative shield"
        className="absolute top-[20%] right-[15%] w-20 h-20 object-contain opacity-50 pointer-events-none -rotate-[12deg]"
      />
    </>
  );
}
