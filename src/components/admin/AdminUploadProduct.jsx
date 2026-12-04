import React, { useState } from "react";
import { FileUp, CheckCircle2 } from "lucide-react";

const INITIAL_PRODUCT_FORM = {
  title: "",
  type: "Cheat Sheet",
  category: "Architecture & Scalability",
  format: "PDF Document",
  description: "",
  file: null
};

export default function AdminUploadProduct({ onTabChange }) {
  const [formData, setFormData] = useState(INITIAL_PRODUCT_FORM);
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
      onTabChange("products");
    }, 2000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          Upload Digital Product / Resource
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          Publish downloadable PDF cheat sheets, interview guides, and starter repositories.
        </p>
      </div>

      {isSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Product resource uploaded successfully! Redirecting to All Products...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 bg-[#0e0e12] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Resource Title
          </label>
          <input
            type="text"
            name="title"
            required
            placeholder="e.g. Distributed Caching & Redis Cheatsheet"
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Resource Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="Cheat Sheet">Cheat Sheet</option>
              <option value="CS Core Notes">CS Core Notes</option>
              <option value="GitHub Repo">GitHub Repo</option>
              <option value="DSA Sheet">DSA Problem Sheet</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Deliverable Format
            </label>
            <input
              type="text"
              name="format"
              placeholder="e.g. PDF & Notion Template"
              value={formData.format}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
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
            placeholder="What does this resource include..."
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => onTabChange("products")}
            className="px-5 py-2.5 rounded-lg border border-white/10 text-gray-300 hover:bg-white/5 text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            <span>Publish Resource</span>
          </button>
        </div>
      </form>
    </div>
  );
}
