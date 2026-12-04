import React from "react";
import { Search, LayoutGrid, Code, Cpu, Layers, Terminal, X } from "lucide-react";

const CohortsFilter = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  totalResults
}) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Web Dev":
        return Code;
      case "DevOps":
        return Cpu;
      case "System Design":
        return Layers;
      case "Data Structures":
        return Terminal;
      default:
        return LayoutGrid;
    }
  };

  return (
    <div className="bg-[#0e0e12]/90 border border-white/10 p-3.5 rounded-xl backdrop-blur-2xl mb-10 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
      {/* Category Pills with Icon Indicator */}
      <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat);
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-[1.02]"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-gray-400"}`} />
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Right Search Input Box & Result Badge */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        {totalResults !== undefined && (
          <span className="hidden sm:inline-block text-[11px] text-gray-400 bg-white/5 border border-white/10 px-3 py-2 rounded-lg whitespace-nowrap">
            <span className="text-cyan-400 font-bold">{totalResults}</span> Batches Found
          </span>
        )}

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search batches..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#16161b] border border-white/10 rounded-lg pl-9 pr-8 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CohortsFilter;
