import React from "react";
import { Link, useLocation } from "react-router-dom";
import TechXLogo from "../common/TechXLogo";
import { 
  Globe, 
  Share2, 
  Mail, 
  ArrowRight,
  Heart,
  MessageSquare
} from "lucide-react";

export default function Footer() {
  const location = useLocation();

  // Hide footer on admin/CMS routes
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] text-gray-400 border-t border-white/10 relative overflow-hidden">
      {/* Glow effect in footer background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-t from-orange-600/10 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center w-fit">
              <TechXLogo size="md" />
            </Link>
            
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Empowering developers with production-grade full-stack skills, system design masterclasses, and hands-on cohort learning.
            </p>

            {/* Newsletter Subscribe Box */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-3">
                Subscribe to Developer Newsletter
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 max-w-md">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-[#121215] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <button 
                  type="submit" 
                  className="bg-orange-500 hover:bg-orange-600 text-white p-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          {/* Column 1: Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/cohorts" className="hover:text-white transition-colors">Featured Courses</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">Tech Blogs</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Developer Tools</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#syllabus-section" className="hover:text-white transition-colors">Curriculum Roadmap</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">FAQs</a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  GitHub Repos
                </a>
              </li>
              <li>
                <a href="#discord" className="hover:text-white transition-colors">Discord Community</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Social */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Connect & Legal
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a 
                href="https://discord.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Discord"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-500">
              <li><a href="#privacy" className="hover:text-gray-400">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-gray-400">Terms of Service</a></li>
              <li><a href="#refund" className="hover:text-gray-400">Refund Policy</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} TECHx Learning LMS. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for developers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
