import React, { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  Terminal, 
  Code2, 
  Users, 
  Rocket 
} from "lucide-react";

export default function LearningStepsSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      stepNumber: "STEP 01",
      title: "Structured Live Cohort Learning",
      description: "Join interactive live classes, dive into production-grade architecture, and learn directly from seasoned senior engineers.",
      icon: Terminal,
      caption: "Interactive Live Classes & Microservices Architecture",
      badge: "LIVE SESSIONS",
      bgGradient: "from-orange-600/20 via-amber-600/10 to-transparent",
      highlights: [
        "Interactive live Q&A with mentors",
        "Deep dives into core fundamentals",
        "Recorded access & lifetime notes"
      ]
    },
    {
      id: 2,
      stepNumber: "STEP 02",
      title: "Hands-on Production Projects",
      description: "Build 5+ real-world full stack applications, implement scalable microservices, and deploy to live cloud infrastructure.",
      icon: Code2,
      caption: "Real-World Full Stack Apps & Cloud Deployment",
      badge: "PRACTICAL PROJECTS",
      bgGradient: "from-amber-600/20 via-orange-600/10 to-transparent",
      highlights: [
        "Build scalable REST & GraphQL APIs",
        "Implement OAuth2, JWT & RBAC security",
        "Deploy on Docker, Kubernetes & AWS"
      ]
    },
    {
      id: 3,
      stepNumber: "STEP 03",
      title: "1-on-1 Mentorship & Code Reviews",
      description: "Receive detailed line-by-line pull request reviews, 1-on-1 guidance, and mock technical interviews to boost confidence.",
      icon: Users,
      caption: "Personalized Pull Request Reviews & Mock Interviews",
      badge: "MENTORSHIP",
      bgGradient: "from-orange-500/20 via-amber-500/10 to-transparent",
      highlights: [
        "Line-by-line code quality feedback",
        "Mock DSA & System Design rounds",
        "Resume & LinkedIn profile optimization"
      ]
    },
    {
      id: 4,
      stepNumber: "STEP 04",
      title: "Career Assistance & Hiring Network",
      description: "Get referred to top tech companies, access exclusive job portals, and land high-paying software developer opportunities.",
      icon: Rocket,
      caption: "Hiring Network Referrals & Career Support",
      badge: "CAREER ASSISTANCE",
      bgGradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      highlights: [
        "Direct referrals to hiring partners",
        "Salary negotiation workshops",
        "Dedicated placement coordinator support"
      ]
    }
  ];

  // Auto-slide transition every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [steps.length]);

  const currentStep = steps[activeStep];
  const IconComponent = currentStep.icon;

  return (
    <section className="relative py-2 bg-[#070708] text-white border-t border-white/5 overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-orange-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <span className="text-orange-400 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 inline-block mb-3">
            YOUR ROADMAP TO SUCCESS
          </span>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            How TECHx Works
          </h2>

          <p className="text-base sm:text-xl text-gray-300 font-normal">
            A proven 4-step learning ecosystem designed to transform beginners and mid-level developers into job-ready software engineers.
          </p>
        </div>

        {/* Interactive Step Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 relative border cursor-pointer ${
                  isActive
                    ? "bg-white/10 border-orange-500/50 text-white shadow-lg"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/8"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold tracking-widest ${isActive ? "text-orange-400" : "text-gray-500"}`}>
                    {step.stepNumber}
                  </span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />}
                </div>
                <h4 className="text-sm font-semibold truncate">{step.title}</h4>

                {/* Active Step Progress Indicator Bar */}
                {isActive && (
                  <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-orange-500 rounded-full animate-in fade-in duration-300" />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Card with Smooth Content & Image Transition */}
        <div className="relative rounded-3xl bg-[#111114] border border-white/10 overflow-hidden shadow-2xl transition-all duration-500">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            
            {/* Left Column: Animated Text Details */}
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between key={activeStep} transition-all duration-500 animate-in fade-in">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-wider mb-4">
                  <IconComponent className="w-4 h-4" />
                  <span>{currentStep.badge}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-tight">
                  {currentStep.title}
                </h3>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                  {currentStep.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-3 mb-8">
                  {currentStep.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Tracker Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-gray-400">
                <span>Step {activeStep + 1} of {steps.length}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Prev
                  </button>
                  <button
                    onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Visual Canvas Graphic */}
            <div className={`lg:col-span-6 bg-gradient-to-br ${currentStep.bgGradient} p-8 sm:p-10 flex flex-col items-center justify-center relative overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10`}>
              
              {/* Background Tech Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

              {/* Animated Graphic Badge */}
              <div className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-black/70 border border-white/15 backdrop-blur-xl shadow-2xl flex flex-col items-center text-center group hover:border-orange-500/40 transition-all duration-300 transform hover:scale-[1.02]">
                <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 mb-6 shadow-inner">
                  <IconComponent className="w-8 h-8" />
                </div>

                <h4 className="text-xl font-bold text-white mb-2">
                  {currentStep.caption}
                </h4>

                <p className="text-xs text-gray-400 mb-6">
                  Interactive real-time execution &amp; personalized evaluation.
                </p>

                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500" 
                    style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Caption Tag */}
              <span className="relative z-10 mt-6 text-xs text-gray-400 font-medium tracking-wider uppercase">
                {currentStep.stepNumber} — {currentStep.badge}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
