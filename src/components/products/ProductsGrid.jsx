import React from "react";
import { Download, FileText, Code, ExternalLink, Layers, CheckCircle2, FileCode } from "lucide-react";

const ProductsGrid = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-[#0e0e12] border-0 rounded-xl shadow-xl">
        <p className="text-gray-400 text-sm">No resources found.</p>
      </div>
    );
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "Cheat Sheet":
        return FileText;
      case "GitHub Repo":
        return Code;
      case "DSA Sheet":
        return Layers;
      default:
        return FileCode;
    }
  };

  const getBadgeStyle = (type) => {
    switch (type) {
      case "Cheat Sheet":
        return "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
      case "GitHub Repo":
        return "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30";
      case "DSA Sheet":
        return "bg-teal-500/20 text-teal-300 border border-teal-500/30";
      default:
        return "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((item) => {
        const Icon = getTypeIcon(item.type);
        return (
          <div
            key={item.id}
            className="bg-[#0e0e12] border-0 rounded-xl overflow-hidden shadow-xl transition-all duration-500 ease-out flex flex-col justify-between group hover:-translate-y-2 hover:ring-1 hover:ring-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-500/15 relative"
          >
            {/* Card Header without Image */}
            <div>
              <div className="p-6 bg-gradient-to-br from-emerald-950/40 via-[#121217] to-[#0e0e12] border-b border-white/5 flex items-start justify-between">
                
                {/* Document Type Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300 shadow-lg shadow-emerald-500/10">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Downloads & Badge Pill */}
                <div className="flex flex-col items-end gap-1.5">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getBadgeStyle(item.type)}`}>
                    {item.type}
                  </span>
                  
                  <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <Download className="w-3 h-3 text-emerald-400" />
                    <span>{item.downloads}</span>
                  </span>
                </div>

              </div>

              {/* Card Body Content */}
              <div className="p-6">
                <span className="text-xs text-emerald-400 font-semibold block mb-1">
                  {item.category}
                </span>

                <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-xs mb-5 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                {/* Key Highlights / Included Topics */}
                <div className="space-y-2 mb-2 border-t border-b border-white/5 py-3.5">
                  {item.highlights.slice(0, 3).map((point, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Footer Action */}
            <div className="px-6 py-4 bg-white/[0.015] border-t border-white/5 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{item.format || "PDF Document"}</span>
                <span className="text-[10px] text-gray-500 block">Free Download</span>
              </div>

              {item.type === "GitHub Repo" ? (
                <a
                  href={item.link || "https://github.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-emerald-600/20 group-hover:scale-105"
                >
                  <span>View Repo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  onClick={() => alert(`Downloading ${item.title} PDF...`)}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-emerald-600/20 group-hover:scale-105"
                >
                  <span>Download PDF</span>
                  <Download className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default ProductsGrid;
