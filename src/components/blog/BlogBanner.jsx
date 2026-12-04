import React, { useEffect, useRef } from "react";
import { Newspaper } from "lucide-react";
import gsap from "gsap";
import bgSvg from "../../assets/background-S4EJ6pKP.svg";

const BlogBanner = () => {
  const bannerRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1 }
      )
        .fromTo(
          descRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          statsRef.current?.children || [],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      className="relative pt-24 pb-16 bg-[#050507] text-white flex flex-col justify-center items-center overflow-hidden border-b border-white/5"
    >
      {/* Purple Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-purple-600/20 via-indigo-950/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-purple-600/15 blur-[100px] pointer-events-none rounded-full" />

      {/* SVG Mesh Pattern */}
      <div className="absolute top-0 inset-x-0 h-[750px] flex justify-center overflow-hidden pointer-events-none z-0 opacity-70">
        <img
          src={bgSvg}
          alt="Background Pattern"
          className="w-[3200px] max-w-none h-auto object-contain object-top"
        />
      </div>

      {/* Banner Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-6 shadow-lg shadow-purple-500/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          <Newspaper className="w-3.5 h-3.5" />
          <span>Engineering Articles & Tech Insights</span>
        </div>

        {/* Hero Title */}
        <div ref={titleRef} className="relative mb-6 flex flex-col items-center select-none pt-2">
          <span className="font-script text-3xl sm:text-5xl text-gray-200 block -mb-3 sm:-mb-5 z-10 relative">
            Stay Ahead with Technical
          </span>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight leading-none bg-gradient-to-r from-purple-300 via-indigo-400 to-pink-500 bg-clip-text text-transparent transform scale-x-105">
            BLOGS & ARTICLES
          </h1>
        </div>

        {/* Description */}
        <p
          ref={descRef}
          className="max-w-2xl mx-auto text-sm sm:text-base text-gray-300 leading-relaxed mb-8"
        >
          Deep dives into System Design architectures, React 19 hooks, Microservices optimization, DevOps CI/CD pipelines, and career advice from senior architects.
        </p>

        {/* Highlights Bar */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10"
        >
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-white">50+</div>
            <div className="text-[11px] text-gray-400">Technical Articles</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-purple-400">100k+</div>
            <div className="text-[11px] text-gray-400">Monthly Readers</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-white">Weekly</div>
            <div className="text-[11px] text-gray-400">Fresh Content</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-purple-400">100% Free</div>
            <div className="text-[11px] text-gray-400">Open Knowledge</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BlogBanner;
