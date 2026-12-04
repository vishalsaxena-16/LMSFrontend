import React, { useState } from "react";
import { Send, Mail, User, MessageSquare, Tag, CheckCircle, Disc as Discord, Clock, MessageCircle } from "lucide-react";

export default function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 4000);
  };

  return (
    <section className="w-full relative mt-8">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[450px] bg-rose-600/10 blur-[160px] pointer-events-none rounded-full" />

      {/* Quick Contact Action Cards Row (3 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
        
        {/* Quick Card 1: Email */}
        <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 flex items-center gap-4 group hover:border-rose-500/40 transition-all duration-300 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 group-hover:scale-110 transition-transform">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Direct Email</h4>
            <a href="mailto:support@techx.dev" className="text-sm font-bold text-white hover:text-rose-400 transition-colors">
              support@techx.dev
            </a>
          </div>
        </div>

        {/* Quick Card 2: Discord */}
        <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 flex items-center gap-4 group hover:border-purple-500/40 transition-all duration-300 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-110 transition-transform">
            <Discord className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Discord Community</h4>
            <span className="text-sm font-bold text-white">50k+ Active Members</span>
          </div>
        </div>

        {/* Quick Card 3: Response Time */}
        <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 flex items-center gap-4 group hover:border-emerald-500/40 transition-all duration-300 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-110 transition-transform">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Support SLA</h4>
            <span className="text-sm font-bold text-white">&lt; 2 Hours Response Time</span>
          </div>
        </div>

      </div>

      {/* Main Glass Form Container */}
      <div className="relative z-10 w-full bg-[#0a0a0d] border border-rose-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden">
        
        {/* Top Decorative Gradient Line */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" />

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Send Us a Direct Message</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Let's Start a Conversation
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed">
            Whether you have questions about our free cohorts, want guidance on your learning roadmap, or need partnership information — we are here to help.
          </p>
        </div>

        {/* Success Notification */}
        {submitted ? (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-8 text-center animate-in fade-in duration-300 max-w-xl mx-auto">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-1">Message Sent Successfully!</h3>
            <p className="text-xs text-gray-300">
              Thank you! Our support team will review your inquiry and reply to your email within 2 hours.
            </p>
          </div>
        ) : (
          /* Form Layout */
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#141418] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/60 focus:ring-1 focus:ring-rose-500/30 transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#141418] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/60 focus:ring-1 focus:ring-rose-500/30 transition-all"
                  />
                </div>
              </div>

            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Subject <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Tag className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Course Guidance / Partnership Inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#141418] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/60 focus:ring-1 focus:ring-rose-500/30 transition-all"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Your Message <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <MessageSquare className="w-4 h-4 absolute left-4 top-3.5 text-gray-500" />
                <textarea
                  rows={4}
                  required
                  placeholder="Type your message or questions in detail..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#141418] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/60 focus:ring-1 focus:ring-rose-500/30 transition-all resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="w-full sm:w-auto bg-gradient-to-r from-rose-500 via-pink-600 to-rose-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs uppercase tracking-wider px-10 py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-rose-500/25 transition-all cursor-pointer hover:scale-[1.02]"
              >
                <span>Submit Message</span>
                <Send className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
}
