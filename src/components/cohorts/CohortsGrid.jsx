import React from "react";
import { Link } from "react-router-dom";
import { Clock, Users, Star, ArrowRight, CheckCircle2 } from "lucide-react";

const CohortsGrid = ({ cohorts }) => {
  if (cohorts.length === 0) {
    return (
      <div className="text-center py-20 bg-[#0e0e12] border-0 rounded-xl shadow-xl">
        <p className="text-gray-400 text-sm">No batches found matching your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cohorts.map((cohort) => (
        <div
          key={cohort.id}
          className="bg-[#0e0e12] border-0 rounded-xl overflow-hidden shadow-xl transition-all duration-500 ease-out flex flex-col justify-between group hover:-translate-y-2 hover:ring-1 hover:ring-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/15 relative"
        >
          {/* Card Media Header */}
          <div>
            <div className="relative h-44 overflow-hidden bg-black">
              <img
                src={cohort.image}
                alt={cohort.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/30 to-transparent" />

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                  {cohort.badge}
                </span>
              </div>

              {/* Rating Badge */}
              <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] text-cyan-400 font-bold flex items-center gap-1 border border-cyan-500/20">
                <Star className="w-3 h-3 fill-cyan-400" />
                <span>{cohort.rating}</span>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-5">
              <h3 className="text-base font-bold text-white mb-2 line-clamp-1 group-hover:text-cyan-400 transition-colors">
                {cohort.title}
              </h3>

              <p className="text-gray-400 text-xs mb-4 line-clamp-2 leading-relaxed">
                {cohort.description}
              </p>

              {/* Key Features / Syllabus Highlights */}
              <div className="space-y-1.5 mb-4 border-t border-b border-white/5 py-3">
                {cohort.highlights.slice(0, 2).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              {/* Course Meta Info */}
              <div className="flex items-center justify-between text-[11px] text-gray-400 mb-2">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-500" />
                  <span>{cohort.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-gray-500" />
                  <span>{cohort.students}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card Footer: Pricing & Action */}
          <div className="px-5 py-4 bg-white/[0.015] border-t border-white/5 flex items-center justify-between">
            <div>
              <span className="text-xl font-bold text-white">{cohort.price}</span>
              <span className="text-[11px] text-gray-500 line-through ml-2">{cohort.originalPrice}</span>
            </div>

            <Link
              to={`/course/${cohort.id}`}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-cyan-500/20 group-hover:scale-105"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      ))}
    </div>
  );
};

export default CohortsGrid;
