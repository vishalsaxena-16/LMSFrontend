import React, { useState } from "react";
import { UploadCloud, CheckCircle2 } from "lucide-react";

const INITIAL_COURSE_FORM = {
  title: "",
  category: "Web Dev",
  price: "",
  originalPrice: "",
  duration: "4 Months",
  badge: "LIVE BATCH",
  description: "",
  highlights: ""
};

export default function AdminUploadCourse({ onTabChange }) {
  const [formData, setFormData] = useState(INITIAL_COURSE_FORM);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onTabChange("courses");
    }, 2000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          Upload New Cohort Course
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          Create a new intensive live mentorship cohort batch.
        </p>
      </div>

      {isSuccess && (
        <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Course cohort published successfully! Redirecting to All Courses...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 bg-[#0e0e12] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Course Title
          </label>
          <input
            type="text"
            name="title"
            required
            placeholder="e.g. Distributed Systems & System Design 2.0"
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            >
              <option value="Web Dev">Web Dev</option>
              <option value="DevOps">DevOps & Cloud</option>
              <option value="System Design">System Design</option>
              <option value="Data Structures">Data Structures & Algorithms</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Badge Label
            </label>
            <input
              type="text"
              name="badge"
              placeholder="e.g. LIVE BATCH, POPULAR"
              value={formData.badge}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Offer Price (₹)
            </label>
            <input
              type="text"
              name="price"
              required
              placeholder="e.g. ₹ 6,999"
              value={formData.price}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Original Price (₹)
            </label>
            <input
              type="text"
              name="originalPrice"
              placeholder="e.g. ₹ 8,999"
              value={formData.originalPrice}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Duration
            </label>
            <input
              type="text"
              name="duration"
              placeholder="e.g. 4 Months"
              value={formData.duration}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Description
          </label>
          <textarea
            name="description"
            rows={3}
            placeholder="Detailed description of what students will learn..."
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => onTabChange("courses")}
            className="px-5 py-2.5 rounded-lg border border-white/10 text-gray-300 hover:bg-white/5 text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/25 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Publish Course</span>
          </button>
        </div>
      </form>
    </div>
  );
}
