import React from "react";
import { Link } from "react-router-dom";
import { Clock, Calendar, ArrowLeft, Share2, Bookmark, CheckCircle2 } from "lucide-react";

export default function BlogDetailContent() {
  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Articles</span>
      </Link>

      {/* Category & Read Time */}
      <div className="flex items-center gap-3 text-xs mb-4">
        <span className="px-3 py-1 rounded-md bg-purple-600/90 text-white font-bold uppercase tracking-wider">
          React 19 & Next.js
        </span>
        <span className="text-gray-400 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-purple-400" />
          6 min read
        </span>
        <span className="text-gray-400 flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-purple-400" />
          Oct 05, 2026
        </span>
      </div>

      {/* Article Title */}
      <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-6">
        Understanding React 19 Compiler: How Auto-Memoization Eliminates useMemo & useCallback
      </h1>

      {/* Author Bar */}
      <div className="flex items-center justify-between border-y border-white/10 py-4 mb-8">
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
            alt="Hitesh Choudhary"
            className="w-10 h-10 rounded-full object-cover border border-white/20"
          />
          <div>
            <div className="text-sm font-bold text-white">Hitesh Choudhary</div>
            <div className="text-xs text-purple-400">Senior Full-Stack Architect & Instructor</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => alert("Article link copied!")}
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => alert("Article bookmarked!")}
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
            title="Bookmark"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cover Image */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-10 border border-white/10">
        <img
          src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop"
          alt="React 19 Compiler"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Body */}
      <div className="prose prose-invert max-w-none space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p className="text-lg text-gray-200 leading-relaxed font-medium">
          For years, React developers have wrestled with manual performance optimization using hooks like <code className="text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">useMemo</code> and <code className="text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">useCallback</code>. With React 19's new Compiler (formerly known as React Forget), this entire paradigm shifts.
        </p>

        <h2 className="text-2xl font-bold text-white pt-4">
          What is the React 19 Compiler?
        </h2>
        <p>
          The React Compiler is an optimizing compiler that automatically memoizes values, calculations, and JSX elements within your components at build time. It understands JavaScript semantics and React rules to generate code that only re-renders when inputs actually mutate.
        </p>

        <div className="p-6 rounded-xl bg-purple-950/20 border border-purple-500/30 my-6">
          <h3 className="text-base font-bold text-purple-300 mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-purple-400" />
            Key Benefits of Auto-Memoization
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-gray-300 list-disc list-inside">
            <li>No more mental overhead deciding when to wrap functions in useCallback</li>
            <li>Eliminates dependency array bugs and stale closures</li>
            <li>Significant reduction in component re-renders for large data tables and forms</li>
            <li>Cleaner, more readable component code that looks like standard idiomatic JavaScript</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold text-white pt-4">
          Conclusion
        </h2>
        <p>
          React 19 marks one of the most developer-friendly updates in React's history. By taking responsibility for memoization away from developers and giving it to the compiler, codebases will become faster, cleaner, and much easier to maintain.
        </p>
      </div>
    </article>
  );
}

