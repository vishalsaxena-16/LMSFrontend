import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  Lightbulb, 
  Link as LinkIcon, 
  User, 
  BookOpen, 
  MessageSquare, 
  CheckCircle,
  Sparkles,
  Code2,
  GraduationCap,
  Zap
} from "lucide-react";
import gsap from "gsap";

export default function BlogSuggestionSection() {
  const [courseName, setCourseName] = useState("");
  const [instructorName, setInstructorName] = useState("");
  const [courseLink, setCourseLink] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const rightGraphicRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".floating-lms-card", {
        y: "-=6",
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.25
      });
    }, rightGraphicRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setCourseName("");
      setInstructorName("");
      setCourseLink("");
      setMessage("");
    }, 4000);
  };

  return (
    <section className="mt-16 w-full relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Main 2-Column Container matching exact grid width */}
      <div className="relative z-10 w-full bg-[#0e0e12] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl overflow-hidden">
        
        {/* Top Decorative Gradient Accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-600 via-orange-500 to-amber-500" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Section Header */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Community Article Request</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-2">
                  Suggest a New Blog Topic or Article
                </h2>

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Have a specific technical guide or article topic in mind? Fill out this request and our engineering team will write a detailed breakdown!
                </p>
              </div>

              {/* Success Notification */}
              {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-8 text-center animate-in fade-in duration-300 my-6">
                  <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white mb-1">Request Submitted!</h3>
                  <p className="text-xs text-gray-300">
                    Thank you! We have logged your article suggestion for our writing pipeline.
                  </p>
                </div>
              ) : (
                /* Suggestion Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Course Title */}
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                        Article / Topic Name <span className="text-purple-400">*</span>
                      </label>
                      <div className="relative">
                        <BookOpen className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Advanced Golang Microservices"
                          value={courseName}
                          onChange={(e) => setCourseName(e.target.value)}
                          className="w-full bg-[#16161b] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 transition-all"
                        />
                      </div>
                    </div>

                    {/* Instructor Name */}
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                        Author / Topic Area <span className="text-purple-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. System Design / DevOps"
                          value={instructorName}
                          onChange={(e) => setInstructorName(e.target.value)}
                          className="w-full bg-[#16161b] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 transition-all"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Reference URL */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                      Reference Link / Resource <span className="text-gray-500">(Optional)</span>
                    </label>
                    <div className="relative">
                      <LinkIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input
                        type="url"
                        placeholder="https://example.com/article or reference link"
                        value={courseLink}
                        onChange={(e) => setCourseLink(e.target.value)}
                        className="w-full bg-[#16161b] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 transition-all"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                      Why this article? <span className="text-gray-500">(Optional note)</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 absolute left-3.5 top-3 text-gray-500" />
                      <textarea
                        rows={2}
                        placeholder="Mention key concepts or questions you'd like answered..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-[#16161b] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-600/25 transition-all cursor-pointer hover:scale-[1.02]"
                    >
                      <span>Submit Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Animated LMS Graphics & Features (5 cols) */}
          <div
            ref={rightGraphicRef}
            className="lg:col-span-5 bg-[#121217] border border-white/10 rounded-xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-xl"
          >
            {/* Ambient Graphic Glow */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-purple-600/20 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-orange-500/15 blur-3xl pointer-events-none rounded-full" />

            {/* Top Badge Graphic */}
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white leading-tight">
                    Why Request Articles?
                  </h3>
                  <p className="text-[11px] text-purple-400 font-semibold">
                    Community Driven Insights
                  </p>
                </div>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed mb-6">
                Our senior engineering team breaks down complex architectures based on student requests and open-source trends.
              </p>
            </div>

            {/* Animated Floating Feature Cards */}
            <div className="space-y-3 relative z-10 mb-6">
              
              <div className="floating-lms-card p-3.5 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Community Prioritized</h4>
                  <p className="text-[10px] text-gray-400">Most requested topics written first.</p>
                </div>
              </div>

              <div className="floating-lms-card p-3.5 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Code Snippets & Repos</h4>
                  <p className="text-[10px] text-gray-400">Every article includes copyable code & diagrams.</p>
                </div>
              </div>

              <div className="floating-lms-card p-3.5 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Free & Open Access</h4>
                  <p className="text-[10px] text-gray-400">No paywalls or registration required.</p>
                </div>
              </div>

            </div>

            {/* Bottom Stats Badge */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-gray-400">Published Guides:</span>
              <span className="font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">
                50+ Technical Articles
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
