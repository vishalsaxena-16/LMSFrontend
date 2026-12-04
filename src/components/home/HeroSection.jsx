import React from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import bgSvg from "../../assets/background-S4EJ6pKP.svg";

const HeroSection = () => {
  const scrollToSyllabus = () => {
    const syllabusSection = document.getElementById("syllabus-section");
    if (syllabusSection) {
      syllabusSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen bg-[#070708] text-white flex flex-col justify-center items-center overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/25 via-orange-900/10 to-transparent pointer-events-none z-0" />

      {/* Background SVG Pattern */}
      <div className="absolute top-0 inset-x-0 h-[1400px] flex justify-center overflow-hidden pointer-events-none z-0 opacity-90">
        <img
          src={bgSvg}
          alt="Background Pattern"
          className="w-[4000px] max-w-none h-auto object-contain object-top"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 flex flex-col items-center text-center">

        {/* Main Title */}
        <div className="relative mb-8 flex flex-col items-center select-none">
          <span className="font-script text-4xl sm:text-6xl md:text-7xl text-white block -mb-5 sm:-mb-8 md:-mb-7 z-10 relative">
            Learn. Build. Elevate.
          </span>
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-black text-manrope uppercase leading-none bg-gradient-to-r from-[#FDC893] via-[#F97316] to-[#C2410C] bg-clip-text text-transparent transform scale-x-110 md:scale-x-120">
            TECHX
          </h1>
        </div>

        {/* Subtitle */}
        <p className="max-w-4xl text-base sm:text-lg md:text-2xl text-gray-200 leading-relaxed mb-8 px-6 sm:px-10 font-normal">
          Accelerate your software engineering journey with <span className="font-semibold text-white">production-grade courses</span>, interactive project roadmaps, curated cheat sheets, and 24/7 AI-powered mentorship.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#enroll"
            className="bg-white text-black font-semibold px-6 py-3 rounded-xl text-base flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-lg"
          >
            <span>Enroll Now</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>

          <button
            onClick={scrollToSyllabus}
            className="bg-white/5 border border-white/20 text-white font-medium px-6 py-3 rounded-xl text-base flex items-center gap-2 hover:bg-white/10 transition-colors backdrop-blur-sm cursor-pointer"
          >
            <span>View Syllabus</span>
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
