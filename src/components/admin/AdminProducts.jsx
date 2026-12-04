import React from "react";
import { FileUp, FileText, Download } from "lucide-react";
import { PRODUCTS } from "../../data/productsData";

export default function AdminProducts({ onTabChange }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Manage Products & Resources
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Digital cheat sheets, PDF guides, repositories, and interview handbooks.
          </p>
        </div>

        <button
          onClick={() => onTabChange("upload-product")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 cursor-pointer self-start sm:self-auto"
        >
          <FileUp className="w-4 h-4" />
          <span>Upload New Resource</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {PRODUCTS.map((prod) => (
          <div
            key={prod.id}
            className="bg-[#0e0e12] border border-white/10 rounded-xl overflow-hidden shadow-lg hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-36 bg-gradient-to-br from-emerald-950/50 via-[#121217] to-[#0e0e12] flex flex-col items-center justify-center border-b border-white/5">
                <div className="flex flex-col items-center justify-center gap-1.5 transition-transform duration-300 group-hover:scale-105">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
                    <FileText className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded">
                    {prod.type}
                  </span>
                </div>

                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-bold uppercase tracking-wider">
                    {prod.category}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1 mb-2">
                  {prod.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{prod.format}</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                    <Download className="w-3.5 h-3.5" />
                    <span>{prod.downloads}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="px-4 py-3 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
              <span className="text-[11px] text-emerald-400 font-semibold">● Published</span>
              <button className="text-xs text-emerald-400 hover:text-emerald-300 font-bold cursor-pointer">
                Manage Asset
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

