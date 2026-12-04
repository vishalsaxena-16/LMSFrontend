import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Code2, Layers, Terminal, Cpu } from "lucide-react";

export default function TrendingSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      id: 1,
      badge: "FEATURED COHORT",
      title: "Full Stack Web & Microservices Masterclass",
      caption: "All in One Full Stack Web Development",
      description: "Master React, Node.js, System Design & Cloud Architecture with hands-on real-world projects.",
      gradient: "from-cyan-600/30 via-blue-600/10 to-black",
      icon: Code2,
      topics: ["React & Next.js", "Node.js & Express", "PostgreSQL & Redis", "Docker & Cloud"]
    },
    {
      id: 2,
      badge: "INTERVIEW SPECIAL",
      title: "Complete Interview Preparation Bundle",
      caption: "All in One Interview Preparation",
      description: "Conquer technical coding interviews with pattern-based DSA, DBMS, Operating Systems & System Design.",
      gradient: "from-blue-600/30 via-indigo-600/10 to-black",
      icon: Terminal,
      topics: ["DBMS & SQL", "System Design", "Computer Networks", "Operating Systems"]
    },
    {
      id: 3,
      badge: "SYSTEM DESIGN",
      title: "High Scalability & Distributed Systems Architecture",
      caption: "All in One System Design & Architecture",
      description: "Learn to architect distributed systems, load balancers, caching strategies & microservice patterns.",
      gradient: "from-sky-500/30 via-cyan-500/10 to-black",
      icon: Layers,
      topics: ["Distributed Systems", "Kafka & Caching", "Database Sharding", "API Gateways"]
    },
    {
      id: 4,
      badge: "DEVOPS & CLOUD",
      title: "DevOps, CI/CD Pipelines & Cloud Automation",
      caption: "All in One DevOps & Cloud Engineering",
      description: "Automate deployments, build robust CI/CD pipelines, and manage cloud infrastructure using Terraform & AWS.",
      gradient: "from-indigo-500/30 via-blue-500/10 to-black",
      icon: Cpu,
      topics: ["AWS Cloud", "CI/CD Pipelines", "Docker & K8s", "Infrastructure as Code"]
    }
  ];

  // Auto-play carousel transition every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const current = slides[currentIndex];

  return (
    <section className="relative py-24 bg-[#070708] text-white border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching exact reference image */}
        <div className="mb-10 text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Trending
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-normal">
            Latest and most Impactful Course that <span className="font-semibold text-white">Combine Fresh Insights</span> with real-world application.
          </p>
        </div>

        {/* Featured Card Carousel Container */}
        <div className="relative group">
          
          {/* Previous / Next Arrow Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/60 border border-white/10 text-white hover:bg-black/90 hover:scale-110 transition-all cursor-pointer backdrop-blur-md opacity-0 group-hover:opacity-100"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/60 border border-white/10 text-white hover:bg-black/90 hover:scale-110 transition-all cursor-pointer backdrop-blur-md opacity-0 group-hover:opacity-100"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Display Card Container */}
          <div className="rounded-3xl bg-[#121215] border border-white/15 overflow-hidden shadow-2xl transition-all duration-500">
            
            {/* Banner Graphic Area with Smooth Fade Animation */}
            <div className={`relative min-h-[360px] sm:min-h-[420px] bg-gradient-to-br ${current.gradient} p-8 sm:p-12 flex flex-col justify-between overflow-hidden`}>
              
              {/* Grid Background Pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

              {/* Top Badge & Slide Count */}
              <div className="flex justify-between items-center relative z-10">
                <span className="px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-xs font-bold tracking-widest uppercase">
                  {current.badge}
                </span>
                <span className="text-xs text-gray-400 font-mono">0{currentIndex + 1} / 0{slides.length}</span>
              </div>

              {/* Animated Slide Content Graphic */}
              <div key={current.id} className="relative z-10 max-w-3xl mx-auto w-full my-6 text-center animate-in fade-in duration-500">
                
                {/* Course Title Overlay */}
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
                  {current.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto mb-8">
                  {current.description}
                </p>

                {/* Topic Badges Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                  {current.topics.map((topic, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-xs font-semibold text-gray-200 shadow-md">
                      {topic}
                    </div>
                  ))}
                </div>

              </div>

              {/* Slide Dots Pagination */}
              <div className="flex items-center justify-center gap-2 relative z-10 pt-4">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === idx ? "w-8 bg-cyan-400" : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>

          </div>

          {/* Bottom Caption Text matching exact reference image */}
          <div className="mt-4 text-center">
            <p className="text-base sm:text-lg font-medium text-gray-300 animate-in fade-in duration-300">
              {current.caption}
            </p>
          </div>

        </div>
     </div>
    </section>
  );
}
