import React from 'react';
import stormImg from './assets/storm.png';
import swipe1Img from './assets/swipe1.jpeg';
import swipe2Img from './assets/swipe2.jpeg';
import shieldImg from './assets/shield.png';

export default function LoginBackground({ hideShield = false }) {
  return (
    <>
      {/* ── Background Elements ── */}
      {/* Left side green glow */}
      <div className="absolute top-[10%] left-[-30%] w-[50vw] h-[80vh] bg-[#00A651]/45 rounded-full blur-[130px] opacity-60 pointer-events-none" />
      {/* Right side green glow (Top Right: from navbar to paragraph) */}
      <div
        className="absolute top-[-10%] right-[-25%] w-[45vw] h-[60vh] bg-[#00A651] rounded-full blur-[140px] opacity-30 pointer-events-none"
      />
      {/* Right side blue glow (Mid Right: from logo down to cards) */}
      <div
        className="absolute top-[40%] right-[-15%] w-[30vw] h-[50vh] bg-[#23489F] rounded-full blur-[140px] opacity-40 pointer-events-none"
      />
      <img
        src={swipe1Img}
        alt=""
        className="absolute object-contain pointer-events-none opacity-90 w-[120px] sm:w-[200px] lg:w-[407px] h-auto lg:h-[316px] top-[15%] left-[-20px] sm:left-[-40px] lg:top-[180px] lg:left-[-95px]"
        style={{
          transform: 'rotate(1.88deg)',
          mixBlendMode: 'multiply',
          filter: 'contrast(1.1) brightness(1.1)'
        }}
      />
      <img
        src={swipe2Img}
        alt=""
        className="absolute object-contain pointer-events-none opacity-90 w-[120px] sm:w-[200px] lg:w-[407px] h-auto lg:h-[316px] bottom-[10%] right-[-20px] sm:right-[-40px] lg:bottom-auto lg:top-[210px] lg:right-[-130px]"
        style={{
          transform: 'rotate(1.88deg)',
          mixBlendMode: 'multiply',
          filter: 'contrast(1.1) brightness(1.1)'
        }}
      />
      {/* Decorative Icons */}
      <img
        src={stormImg}
        alt="Decorative lightning"
        className="absolute top-[10%] left-[5%] lg:top-[18%] lg:left-[20%] w-10 h-8 lg:w-[72px] lg:h-16 object-contain opacity-30 pointer-events-none rotate-[12deg]"
      />
      {!hideShield && (
        <img
          src={shieldImg}
          alt="Decorative shield"
          className="absolute top-[12%] right-[5%] lg:top-[20%] lg:right-[15%] w-10 h-10 lg:w-20 lg:h-20 object-contain opacity-50 pointer-events-none -rotate-[12deg]"
        />
      )}
    </>
  );
}

