import React from "react";
import { Link } from "react-router-dom";
import { Clock, Calendar, ArrowRight } from "lucide-react";

const BlogGrid = ({ blogs }) => {
  if (blogs.length === 0) {
    return (
      <div className="text-center py-20 bg-[#0e0e12] border-0 rounded-xl shadow-xl">
        <p className="text-gray-400 text-sm">No articles found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map((article) => (
        <div
          key={article.id}
          className="bg-[#0e0e12] border-0 rounded-xl overflow-hidden shadow-xl transition-all duration-500 ease-out flex flex-col justify-between group hover:-translate-y-2 hover:ring-1 hover:ring-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/15 relative"
        >
          {/* Cover Image & Category Badge */}
          <div>
            <div className="relative h-48 overflow-hidden bg-black">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/30 to-transparent" />

              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-purple-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                  {article.category}
                </span>
              </div>

              {/* Read Time Tag */}
              <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] text-gray-300 font-semibold flex items-center gap-1 border border-white/10">
                <Clock className="w-3 h-3 text-purple-400" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5">
              <div className="flex items-center gap-3 text-[11px] text-gray-400 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-purple-400" />
                  <span>{article.date}</span>
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-2 line-clamp-2 leading-snug group-hover:text-purple-400 transition-colors">
                {article.title}
              </h3>

              <p className="text-gray-400 text-xs mb-4 line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>

          {/* Footer: Author Info & CTA */}
          <div className="px-5 py-4 bg-white/[0.015] border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={article.authorAvatar}
                alt={article.author}
                className="w-7 h-7 rounded-full object-cover border border-white/10"
              />
              <span className="text-xs font-semibold text-gray-300">{article.author}</span>
            </div>

            <Link
              to={`/blog/${article.id}`}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-purple-600/20 group-hover:scale-105"
            >
              <span>Read</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      ))}
    </div>
  );
};

export default BlogGrid;
