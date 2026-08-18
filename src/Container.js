import React from "react";
import { Link } from "react-router-dom";

import containerBg from "./assets/ContainerRectangle.png";
import middleLogo from "./assets/ContainerMiddleLogo.png";
import rightLogo from "./assets/ContainerRightLogo.png";

import { ArrowRight } from "lucide-react";

const Container = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 my-16">
      <div
        className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[24px]
                  min-h-[180px] sm:min-h-[200px] lg:min-h-[210px]
                   flex flex-col lg:flex-row items-center justify-start lg:justify-between gap-10
                   px-6 sm:px-8 lg:px-10 py-8"
        style={{
          backgroundImage: `url(${containerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Decorative Middle Logo */}
        <img
          src={middleLogo}
          alt="Middle Logo"
          className="pointer-events-none absolute
                     bottom-0
                     left-1/2
                     lg:left-[42%]
                     -translate-x-1/2
                     w-[90px]
                     sm:w-[120px]
                     lg:w-[170px]
                     object-contain
                     opacity-70
                     z-0"
        />

        {/* Decorative Right Logo */}
        <img
          src={rightLogo}
          alt=""
          className="pointer-events-none absolute
                     right-0
                     top-0
                     w-[90px]
                     sm:w-[130px]
                     lg:w-[180px]
                     opacity-70
                     z-0"
        />

        {/* LEFT CONTENT */}
        <div className="relative z-10 pl-6 w-full max-w-[420px] text-center lg:text-left">
          <p className="text-white/80 uppercase tracking-[2px]
                        text-[10px] sm:text-xs">
            Join Our Journey
          </p>

          <h2
            className="mt-3
                       font-semibold
                       text-white
                       leading-tight
                       text-[18px]
                       sm:text-[28px]
                       lg:text-[34px]"
          >
            Ready to Grow With
            <br />
            Experts You Can Trust?
          </h2>

          <p
            className="mt-4
                       text-white/90
                       text-[13px]
                       sm:text-[14px]
                       lg:text-[15px]
                       leading-7
                       max-w-md
                       mx-auto
                       lg:mx-0"
          >
            Let our team of experts guide you towards smarter investment
            decisions.
          </p>
        </div>

        {/* BUTTONS */}
        <div
          className="relative z-10
                     flex flex-col
                     sm:flex-row
                     gap-4
                     mt-8
                     lg:mt-0
                     lg:mr-40"
        >
          <Link
            to="/contact"
            className="bg-white
                       text-[#1E4CC8]
                       rounded-xl
                       px-4
                       py-4
                       text-sm
                       font-medium
                       flex
                       items-center
                       justify-center
                       gap-2
                       hover:scale-105
                       transition"
          >
            Contact Our Team
            <ArrowRight size={16} />
          </Link>

          <Link
            to="/signup"
            className="border border-white
                       text-white
                       rounded-xl
                       px-4
                       py-4
                       text-sm
                       font-medium
                       flex
                       items-center
                       justify-center
                       gap-2
                       hover:bg-white
                       hover:text-[#1E4CC8]
                       transition"
          >
            Join SwipeNGrow
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Container;