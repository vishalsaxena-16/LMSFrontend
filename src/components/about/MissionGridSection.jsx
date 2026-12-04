import React from "react";
import { DollarSign, Rocket, Bot, Users, CheckCircle2, Sparkles } from "lucide-react";

export default function MissionGridSection() {
  return (
    <section className="mb-20 relative">
      {/* Section Sub-heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Core Promise</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
          Built for Students, Driven by Impact
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Saving student money while providing world-class engineering education to help everyone crack dream software careers.
        </p>
      </div>

      {/* Modern Asymmetric Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Bento 1: Main Big Feature (8 cols) */}
        <div className="lg:col-span-8 bg-[#0c0c10] border border-white/10 rounded-2xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between group hover:border-rose-500/40 transition-all duration-500 shadow-2xl">
          {/* Ambient Corner Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-600/15 blur-3xl pointer-events-none rounded-full" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 font-bold shadow-lg">
                <DollarSign className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold uppercase tracking-wider">
                ₹0 Tuition Fee
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 group-hover:text-rose-400 transition-colors">
              Save Lakhs on Bootcamps & Learn 100% Free
            </h3>

            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-xl">
              Commercial tech bootcamps charge ₹1.5 Lakhs+ for basic web development. TECHx provides production-grade full-stack, microservices, and system design education with zero tuition fees.
            </p>

            {/* Interactive Code Preview Terminal Mockup */}
            <div className="bg-[#050508] border border-white/10 rounded-xl p-4 font-mono text-xs text-gray-300 space-y-1.5 shadow-inner">
              <div className="flex items-center gap-1.5 pb-2 border-b border-white/10 text-gray-500 text-[10px]">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2">techx-free-cohort.sh</span>
              </div>
              <p className="text-rose-400">$ npx techx enroll --cost=0</p>
              <p className="text-emerald-400">✓ Granted full access to 177+ HD Sessions & Source Code Repos</p>
              <p className="text-gray-400">// Zero credit card required. Free forever.</p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-rose-400" />
              <span>Full Access to All 50+ Modules</span>
            </span>
            <span className="text-rose-400 font-semibold">100% Open Access</span>
          </div>
        </div>

        {/* Bento 2: FAANG Placement Card (4 cols) */}
        <div className="lg:col-span-4 bg-[#0c0c10] border border-white/10 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between group hover:border-pink-500/40 transition-all duration-500 shadow-2xl">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-600/15 blur-3xl pointer-events-none rounded-full" />

          <div>
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-6 shadow-lg">
              <Rocket className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
              FAANG & Startup Career Placement
            </h3>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
              Our pattern-based DSA sheets and system design mock interviews prepare you to clear high-paying SDE technical rounds.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-white/5 pt-4 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Resume & Portfolio Audits</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
              <span>300+ Pattern DSA Questions</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Mock Technical Interviews</span>
            </div>
          </div>
        </div>

        {/* Bento 3: AI Mentorship (4 cols) */}
        <div className="lg:col-span-4 bg-[#0c0c10] border border-white/10 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between group hover:border-amber-500/40 transition-all duration-500 shadow-2xl">
          <div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 shadow-lg">
              <Bot className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
              24/7 AI TECHx Mentorship
            </h3>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
              Instant automated code reviews, error debugging, and database optimization tips available around the clock.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-amber-400 font-semibold flex items-center justify-between">
            <span>Instant Response Time</span>
            <span className="text-white font-bold">&lt; 1 Second</span>
          </div>
        </div>

        {/* Bento 4: Developer Ecosystem (8 cols) */}
        <div className="lg:col-span-8 bg-[#0c0c10] border border-white/10 rounded-2xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between group hover:border-purple-500/40 transition-all duration-500 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4 shadow-lg">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                50,000+ Active Developer Community
              </h3>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-lg">
                Join thousands of engineers collaborating on Discord, reviewing open-source code, and building real SaaS products together.
              </p>
            </div>

            <div className="shrink-0 bg-purple-500/10 border border-purple-500/30 p-4 rounded-xl text-center">
              <div className="text-2xl font-black text-purple-300">50,000+</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Active Members</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
