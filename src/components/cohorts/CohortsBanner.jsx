import React, { useEffect, useRef } from "react";
import { Sparkles, Terminal, Cpu, Layers, Code, Zap } from "lucide-react";
import gsap from "gsap";
import bgSvg from "../../assets/background-S4EJ6pKP.svg";

const CohortsBanner = () => {
  const bannerRef = useRef(null);
  const titleRef = useRef(null);
  const badgeRef = useRef(null);
  const descRef = useRef(null);
  const tagsRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Stagger Animation
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      )
        .fromTo(
          titleRef.current,
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1 },
          "-=0.5"
        )
        .fromTo(
          descRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          tagsRef.current?.children || [],
          { y: 20, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.08 },
          "-=0.4"
        )
        .fromTo(
          statsRef.current?.children || [],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          "-=0.3"
        );

      // Continuous Floating Floating Animation for Tags
      gsap.to(".floating-tag", {
        y: "-=8",
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3
      });
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  const techStack = [
    { name: "React 19 & Next.js", icon: Code, color: "text-cyan-400" },
    { name: "Node.js & Microservices", icon: Terminal, color: "text-emerald-400" },
    { name: "Kafka & Redis Caching", icon: Zap, color: "text-amber-400" },
    { name: "Docker & AWS DevOps", icon: Cpu, color: "text-sky-400" },
    { name: "System Design (HLD/LLD)", icon: Layers, color: "text-purple-400" }
  ];

  return (
    <section
      ref={bannerRef}
      className="relative pt-28 pb-16 bg-[#050507] text-white flex flex-col justify-center items-center overflow-hidden border-b border-white/5"
    >
      {/* Background Ambient Radial Glow Layers */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-cyan-500/25 via-blue-600/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-cyan-600/15 blur-[100px] pointer-events-none rounded-full" />

      {/* SVG Mesh Overlay */}
      <div className="absolute top-0 inset-x-0 h-[750px] flex justify-center overflow-hidden pointer-events-none z-0 opacity-70">
        <img
          src={bgSvg}
          alt="Background Pattern"
          className="w-[3200px] max-w-none h-auto object-contain object-top"
        />
      </div>

      {/* Main Banner Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Top Floating Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6 shadow-lg shadow-cyan-500/10 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <Sparkles className="w-3.5 h-3.5" />
          <span>Live Mentorship & Intensive Cohorts</span>
        </div>

        {/* Hero Title */}
        <div ref={titleRef} className="relative mb-6 flex flex-col items-center select-none">
          <span className="font-script text-3xl sm:text-5xl text-gray-200 block -mb-3 sm:-mb-5 z-10 relative">
            Master Engineering with
          </span>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight leading-none bg-gradient-to-r from-cyan-200 via-sky-400 to-blue-600 bg-clip-text text-transparent transform scale-x-105">
            TECHX BATCHES
          </h1>
        </div>

        {/* Subtitle Description */}
        <p
          ref={descRef}
          className="max-w-2xl mx-auto text-sm sm:text-base text-gray-300 leading-relaxed mb-8"
        >
          Production-grade curriculum designed by senior architects. Master full-stack development, distributed microservices, cloud deployments, and system design through live interactive sessions.
        </p>

        {/* Floating Tech Stack Pills */}
        <div ref={tagsRef} className="flex flex-wrap justify-center gap-2.5 mb-10">
          {techStack.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <div
                key={i}
                className="floating-tag flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0e0e12]/90 border border-white/10 backdrop-blur-md text-xs font-medium text-gray-200 shadow-md hover:border-cyan-500/30 transition-colors"
              >
                <Icon className={`w-3.5 h-3.5 ${tech.color}`} />
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>

        {/* Highlight Stats Bar */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10"
        >
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-white">4.9 ★</div>
            <div className="text-[11px] text-gray-400">Student Satisfaction</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">100%</div>
            <div className="text-[11px] text-gray-400">Live & Recorded Access</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-white">20+</div>
            <div className="text-[11px] text-gray-400">Real Production Projects</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">24/7</div>
            <div className="text-[11px] text-gray-400">AI TECHx Doubt Support</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CohortsBanner;
