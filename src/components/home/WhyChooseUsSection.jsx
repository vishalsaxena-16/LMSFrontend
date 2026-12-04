import React from "react";
import { ArrowRight } from "lucide-react";

export default function WhyChooseUsSection() {
  return (
    <section className="relative py-24 bg-[#070708] text-white border-t border-white/5 overflow-hidden">
      {/* Background Radial Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber-600/10 blur-[140px] pointer-events-none rounded-lg" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching exact reference layout */}
        <div className="mb-14 text-left">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-base sm:text-xl text-gray-300 font-normal max-w-4xl leading-relaxed">
            Our purpose is to make developer education accessible and accountable. With our <span className="font-semibold text-amber-400">Interactive Learning &amp; Progress Tracking System</span>, every learner's progress is monitored, guided, and transformed into measurable growth.
          </p>
        </div>

        {/* Bento Grid Container with Borders */}
        <div className="rounded-lg bg-[#0c0c0e] border border-white/10 overflow-hidden shadow-2xl">
          
          {/* Row 1: 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-b border-white/10">
            
            {/* Card 1 */}
            <div className="p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/15 border border-blue-500/30 text-blue-400 mb-6">
                  Flexible Access
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  Free &amp; Premium Courses
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Start learning with free foundational modules or upgrade to comprehensive live cohorts tailored to your engineering goals.
                </p>
              </div>
              <a href="#courses" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Browse Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 2 */}
            <div className="p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 border border-purple-500/30 text-purple-400 mb-6">
                  Real-world Tasks
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  Production Assignments
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Solve industry-relevant challenges that mirror real backend and frontend engineering expectations and build job-ready skills.
                </p>
              </div>
              <a href="#assignments" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Assignments</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 3 */}
            <div className="p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-500/30 text-amber-400 mb-6">
                  Peer Reviews
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  Constructive Feedback
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Give and receive constructive feedback to improve code quality and architecture via collaborative peer learning.
                </p>
              </div>
              <a href="#reviews" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Code Reviews</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Row 2: 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-b border-white/10">
            
            {/* Card 4 */}
            <div className="p-7 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gray-500/15 border border-gray-500/30 text-gray-300 mb-6">
                  Community
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  Developer Guidance
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  Get guidance and grow with our active developer community on Discord and forums.
                </p>
              </div>
              <a href="#community" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Join Discord</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 5 */}
            <div className="p-7 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-500/30 text-amber-400 mb-6">
                  Trainings
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  Expert Live Classes
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  We bring industry experts into live classes for practical real-world architecture insights.
                </p>
              </div>
              <a href="#trainings" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Start Learning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 6 */}
            <div className="p-7 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/15 border border-blue-500/30 text-blue-400 mb-6">
                  Self Learning
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  Paced Tutorials
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  We offer in-depth self-paced courses for you to learn anytime on your own schedule.
                </p>
              </div>
              <a href="#library" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Explore Library</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 7 */}
            <div className="p-7 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 border border-purple-500/30 text-purple-400 mb-6">
                  Writing
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  Technical Articles
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  Technical writing &amp; blog breakdowns show your strong grip on your tech-stack.
                </p>
              </div>
              <a href="#blogs" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Read Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Row 3: 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            
            {/* Card 8 */}
            <div className="p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 border border-rose-500/30 text-rose-400 mb-6">
                  Proof of Work
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-rose-400 transition-colors">
                  Public Developer Portfolio
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Everything you create builds a verified public portfolio you can proudly share with tech recruiters and hiring managers.
                </p>
              </div>
              <a href="#portfolio" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Learn in Public</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 9 */}
            <div className="p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.07] hover:ring-1 hover:ring-white/30 hover:shadow-2xl transition-all duration-300 relative z-10 group">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 mb-6">
                  Progress Analytics
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  Real-time Milestone Tracking
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Track project submissions, manage course assignments, and monitor your overall learning progress in real-time.
                </p>
              </div>
              <a href="#analytics" className="text-xs font-medium text-gray-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                <span>Dashboard Analytics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
