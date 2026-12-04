import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Clock, Percent, ChevronRight } from "lucide-react";

export default function CoursePricingCard({
  price = "₹ 6,999",
  originalPrice = "₹ 8,999",
  discount = "22% OFF",
  validity = "Valid for 1095 days"
}) {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleStartTrial = () => {
    navigate(id ? `/course/${id}/learn` : "/course/learn");
  };
  return (
    <div className="rounded-2xl bg-[#0e0e11] border border-white/10 p-6 shadow-xl">
      {/* Banner Thumbnail */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-black mb-5 border border-white/10">
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop"
          alt="Web Dev Cohort"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-between p-4">
          <div className="self-end">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500 text-white uppercase tracking-wider">
              LIVE
            </span>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-black text-white uppercase tracking-wider">
              WEB DEV COHORT
            </h3>
          </div>
        </div>
      </div>

      {/* Validity Info */}
      <div className="flex items-center gap-2 text-xs text-gray-300 mb-4">
        <Clock className="w-4 h-4 text-gray-400" />
        <span>{validity}</span>
      </div>

      {/* Coupons Box */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 mb-6 text-xs text-cyan-400">
        <div className="flex items-center gap-2">
          <Percent className="w-4 h-4 text-cyan-400" />
          <span>No Coupons Available</span>
        </div>
        <div className="flex items-center text-gray-400 hover:text-white cursor-pointer">
          <span>0 Offers</span>
          <ChevronRight className="w-4 h-4 ml-0.5" />
        </div>
      </div>

      {/* Pricing Section */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl font-bold text-white">
          {price}
        </span>
        <span className="text-base text-gray-400 line-through">
          {originalPrice}
        </span>
        <span className="px-2 py-0.5 rounded text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
          {discount}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 mb-8">
        <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-sm uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-cyan-500/25">
          BUY BATCH
        </button>

        <button
          onClick={handleStartTrial}
          className="w-full py-3.5 rounded-xl border border-white/20 hover:bg-white/5 text-gray-200 font-bold text-sm uppercase tracking-wider transition-colors cursor-pointer"
        >
          START A FREE TRIAL
        </button>
      </div>

      {/* What's Included Section */}
      <div className="space-y-2.5 pt-6 border-t border-white/10 text-xs text-gray-300">
        <h4 className="font-bold text-white text-sm mb-3">
          What's included
        </h4>

        <p className="flex items-center gap-2">
          <span className="text-gray-400 font-bold">+</span> 177 lessons
        </p>
        <p className="flex items-center gap-2">
          <span className="text-gray-400 font-bold">+</span> 20 Tests
        </p>
        <p className="flex items-center gap-2">
          <span className="text-gray-400 font-bold">+</span> 70 attachments
        </p>
        <p className="flex items-center gap-2">
          <span className="text-gray-400 font-bold">+</span> 120 hours of content
        </p>
      </div>
    </div>
  );
}

