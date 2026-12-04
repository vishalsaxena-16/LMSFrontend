import React from "react";

export default function TechXLogo({ size = "md", className = "" }) {
  const isSmall = size === "sm";

  return (
    <div className={`flex items-center gap-2.5 group select-none ${className}`}>
      {/* Sleek Futuristic TECHx Emblem */}
      <div
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-black/60 border border-orange-500/30 p-2 shadow-lg shadow-orange-500/10 group-hover:border-orange-500/60 group-hover:shadow-orange-500/30 group-hover:scale-105 transition-all duration-300 backdrop-blur-md ${
          isSmall ? "w-8 h-8" : "w-10 h-10"
        }`}
      >
        <svg
          className={`${
            isSmall ? "w-5 h-5" : "w-6 h-6"
          } filter drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]`}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 8L14 16L6 24"
            stroke="url(#techx-orange-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 8L18 16L26 24"
            stroke="url(#techx-orange-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="3.2" fill="#F97316" />
          <defs>
            <linearGradient
              id="techx-orange-grad"
              x1="6"
              y1="8"
              x2="26"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF8A00" />
              <stop offset="0.5" stopColor="#F97316" />
              <stop offset="1" stopColor="#FFC107" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex items-center leading-none">
        <span
          className={`${
            isSmall ? "text-lg" : "text-xl"
          } tracking-wider text-white font-black`}
        >
          TECH
        </span>
        <span
          className={`${
            isSmall ? "text-xl" : "text-2xl"
          } font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 ml-0.5 transform -translate-y-0.5 drop-shadow-[0_0_10px_rgba(249,115,22,0.6)]`}
        >
          x
        </span>
      </div>
    </div>
  );
}
