import React, { useState } from "react";
import {
  ArrowLeft,
  UploadCloud,
  Sparkles,
  CheckCircle,
  Image as ImageIcon,
  BookOpen,
  User,
  Clock,
  Calendar,
  Tag,
  FileText,
  Briefcase
} from "lucide-react";

const BLOG_CATEGORIES = [
  "React 19 & Next.js",
  "System Design",
  "DevOps & Cloud",
  "DSA & Interviews",
  "Databases & SQL",
  "Full-Stack Development",
  "AI & LLM Engineering"
];

const INITIAL_BLOG_FORM = {
  title: "",
  category: "React 19 & Next.js",
  readTime: "6 min read",
  date: "Nov 16, 2026",
  authorName: "Hitesh Choudhary",
  authorRole: "Senior Full-Stack Architect & Instructor",
  authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop",
  excerpt: "",
  content: ""
};

export default function AdminUploadBlog({ onTabChange }) {
  const [formData, setFormData] = useState(INITIAL_BLOG_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onTabChange("blogs");
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange("blogs")}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <UploadCloud className="w-6 h-6 text-orange-400" />
              Write & Publish Blog Article
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Create deep-dive technical tutorials matching the exact frontend blog detail design.
            </p>
          </div>
        </div>

        <button
          onClick={() => onTabChange("blogs")}
          className="text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer hidden sm:block"
        >
          Cancel & Back
        </button>
      </div>

      {submitted && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex items-center gap-3 text-emerald-400 animate-in fade-in duration-300">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <span className="font-bold">Article Published Successfully!</span> Redirecting back to blog articles list...
          </div>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Article Primary Details */}
        <div className="bg-[#111115] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Article Basic Information
          </h2>

          {/* Title */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Article Title <span className="text-orange-400">*</span>
            </label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g. Understanding React 19 Compiler: How Auto-Memoization Eliminates useMemo"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-[#18181f] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
            />
          </div>

          {/* Category & Read Time & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Category <span className="text-orange-400">*</span>
              </label>
              <div className="relative">
                <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-[#18181f] border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500/50"
                >
                  {BLOG_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Read Time <span className="text-orange-400">*</span>
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  name="readTime"
                  required
                  placeholder="e.g. 6 min read"
                  value={formData.readTime}
                  onChange={handleChange}
                  className="w-full bg-[#18181f] border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Publish Date <span className="text-orange-400">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  name="date"
                  required
                  placeholder="e.g. Oct 05, 2026"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-[#18181f] border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                />
              </div>
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Short Summary / Excerpt <span className="text-orange-400">*</span>
            </label>
            <textarea
              name="excerpt"
              rows={2}
              required
              placeholder="Brief description shown on blog preview cards and search results..."
              value={formData.excerpt}
              onChange={handleChange}
              className="w-full bg-[#18181f] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
            />
          </div>
        </div>

        {/* Cover Image & Author Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Author Card */}
          <div className="bg-[#111115] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
              <User className="w-4 h-4" />
              Author Details
            </h2>

            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Author Name <span className="text-orange-400">*</span>
              </label>
              <input
                type="text"
                name="authorName"
                required
                value={formData.authorName}
                onChange={handleChange}
                className="w-full bg-[#18181f] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Author Role / Designation
              </label>
              <div className="relative">
                <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  name="authorRole"
                  value={formData.authorRole}
                  onChange={handleChange}
                  className="w-full bg-[#18181f] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Author Avatar Image URL
              </label>
              <div className="flex items-center gap-3">
                <img
                  src={formData.authorAvatar}
                  alt="Avatar Preview"
                  className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0"
                />
                <input
                  type="url"
                  name="authorAvatar"
                  value={formData.authorAvatar}
                  onChange={handleChange}
                  className="w-full bg-[#18181f] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                />
              </div>
            </div>
          </div>

          {/* Cover Image Card */}
          <div className="bg-[#111115] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Cover Image
            </h2>

            <div>
              <label className="block text-[11px] font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Cover Image URL <span className="text-orange-400">*</span>
              </label>
              <input
                type="url"
                name="coverImage"
                required
                value={formData.coverImage}
                onChange={handleChange}
                className="w-full bg-[#18181f] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
              />
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black/50 border border-white/10">
              <img
                src={formData.coverImage}
                alt="Cover Preview"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] text-gray-300 font-medium">
                Live Cover Preview
              </span>
            </div>
          </div>
        </div>

        {/* Full Article Content */}
        <div className="bg-[#111115] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Article Full Body / Content
            </h2>
            <span className="text-[10px] text-gray-400">
              Formatted for Markdown or Standard Headings & Paragraphs
            </span>
          </div>

          <textarea
            name="content"
            rows={10}
            required
            placeholder="Write the full technical article here... Include architectural explanations, code snippets, and key takeaways."
            value={formData.content}
            onChange={handleChange}
            className="w-full bg-[#18181f] border border-white/10 rounded-xl p-4 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 leading-relaxed"
          />
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => onTabChange("blogs")}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 text-xs font-semibold transition-all cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Publish Article</span>
          </button>
        </div>
      </form>
    </div>
  );
}

