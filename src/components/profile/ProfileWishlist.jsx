import React from "react";
import { Link } from "react-router-dom";
import { Heart, FileText, Star, Clock, Trash2, ArrowRight } from "lucide-react";

export default function ProfileWishlist({ items = [], onRemoveItem }) {
  if (items.length === 0) {
    return (
      <div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-6 tracking-tight">
          My Wishlist
        </h1>
        <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 bg-[#0e0e12] rounded-xl border border-white/5">
          <div className="p-5 bg-white/5 rounded-full border border-white/10">
            <Heart className="w-10 h-10 text-[#f97316]" />
          </div>
          <p className="text-gray-400 text-sm">
            You have no wishlisted items yet.
          </p>
          <Link
            to="/cohorts"
            className="mt-2 px-6 py-2.5 rounded-md bg-[#f97316] text-white font-bold text-xs"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-6 tracking-tight">
        My Wishlist
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className={`bg-[#0e0e12] border border-white/10 rounded-xl overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
              item.type === "product"
                ? "hover:border-emerald-500/50"
                : "hover:border-[#f97316]/50"
            }`}
          >
            {/* Header Section */}
            <div>
              {item.type === "product" ? (
                /* Product Header: Dark Theme with Emerald Glow & Green PDF Logo */
                <div className="relative h-36 bg-gradient-to-br from-emerald-950/50 via-[#121217] to-[#0e0e12] flex flex-col items-center justify-center border-b border-white/5">
                  <div className="flex flex-col items-center justify-center gap-1.5 transition-transform duration-300 group-hover:scale-105">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10 group-hover:bg-emerald-500/20">
                      <FileText className="w-6 h-6 text-emerald-400" />
                    </div>
                    <span className="text-[10px] font-extrabold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded">
                      PDF
                    </span>
                  </div>

                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                </div>
              ) : (
                /* Course Header: Image with Badge & Rating */
                <div className="relative h-36 overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent" />

                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded bg-[#f97316] text-white text-[9px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>

                  <div className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-amber-400 font-bold flex items-center gap-1 border border-white/10">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>
              )}

              {/* Card Content Body */}
              <div className="p-4">
                <h3
                  className={`text-sm font-bold text-white transition-colors line-clamp-1 mb-2 ${
                    item.type === "product"
                      ? "group-hover:text-emerald-400"
                      : "group-hover:text-[#f97316]"
                  }`}
                >
                  {item.title}
                </h3>

                {/* Meta & Pricing */}
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    {item.type === "product" ? (
                      <FileText className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-gray-500" />
                    )}
                    <span>{item.duration || item.meta}</span>
                  </div>

                  <div>
                    <span className="font-bold text-white">{item.price}</span>
                    <span className="text-[11px] text-gray-500 line-through ml-1.5">
                      {item.originalPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Footer: Action Buttons */}
            <div className="px-4 py-3 bg-white/[0.02] border-t border-white/5 flex items-center justify-between gap-2">
              <button
                onClick={() => onRemoveItem && onRemoveItem(item.id)}
                className="p-2 rounded-md bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-400 transition-colors border border-white/10 cursor-pointer"
                title="Remove from wishlist"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              <Link
                to={`/course/${item.id}`}
                className={`w-full sm:w-auto text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-md flex items-center justify-center gap-1.5 transition-all shadow-md group-hover:scale-105 ${
                  item.type === "product"
                    ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20"
                    : "bg-[#f97316] hover:bg-[#ea580c] shadow-orange-500/20"
                }`}
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

