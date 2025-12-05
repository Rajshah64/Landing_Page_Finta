import Image from "next/image";
import React from "react";

export const Hero = () => {
  return (
    <div className="flex flex-col items-center pt-16">
      <div className="pb-16 ">
        <div className="flex items-center gap-2 justify-between bg-[#edf2f6] rounded-2xl text-xs font-bold w-fit px-2 py-2 text-[#474748] hover:bg-neutral-300 cursor-pointer">
            <span>We're hiring Founding Ruby Engineers </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-arrow-right-icon lucide-arrow-right"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
        </div>
      </div>
      <div className="text-6xl font-varela max-w-2xl text-center font-semibold">Magically simplify accounting and taxes</div>
      <div className="text-center max-w-md mx-auto my-4 text-[#59595c] font-varela">
        
        Automated bookkeeping. Effortless tax filing. Financial clarity. Setup in
        10mins.
      </div>
      <div className="flex gap-4 mt-8 mb-16">
        <button className="bg-[#2579F4] px-4 py-2 text-center rounded-lg
        text-white text-sm font-semibold font-varela hover:bg-[#184cb5] text-shadow-md cursor-pointer  transition duration-200 ease-in-out ">Get Started</button>
        <button className="flex items-center justify-center gap-1 px-2 text-center rounded-lg hover:bg-neutral-300 cursor-pointer  transition duration-200 ease-in-out ">
          <span>Pricing</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-arrow-right-icon lucide-arrow-right"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
