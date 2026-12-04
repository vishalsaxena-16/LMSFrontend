import React from "react";
import { PlusCircle, Clock, Users, Star, ArrowRight } from "lucide-react";
import { COURSES } from "../../data/coursesData";

export default function AdminCourses({ onTabChange }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Manage Courses
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Active cohorts, curriculum outlines, and enrolled batch limits.
          </p>
        </div>

        <button
          onClick={() => onTabChange("upload-course")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Upload New Course</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {COURSES.map((course) => (
          <div
            key={course.id}
            className="bg-[#0e0e12] border border-white/10 rounded-xl overflow-hidden shadow-lg hover:border-orange-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-36 overflow-hidden bg-black">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent" />

                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 rounded bg-[#f97316] text-white text-[9px] font-bold uppercase tracking-wider">
                    {course.badge}
                  </span>
                </div>

                <div className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-amber-400 font-bold flex items-center gap-1 border border-white/10">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{course.rating}</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1 mb-2">
                  {course.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="font-bold text-white">
                    {course.price}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 py-3 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
              <span className="text-[11px] text-emerald-400 font-semibold">● Active Batch</span>
              <button className="text-xs text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1 cursor-pointer">
                <span>Edit Batch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

