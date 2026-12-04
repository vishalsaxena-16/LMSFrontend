import React from "react";
import { 
  TrendingUp, 
  PlusCircle, 
  FileUp, 
  ArrowUpRight 
} from "lucide-react";
import { 
  DASHBOARD_STATS, 
  RECENT_ENROLLMENTS, 
  BATCH_CAPACITIES 
} from "../../data/adminData";

export default function AdminDashboard({ onTabChange }) {
  return (
    <div className="space-y-8">
      {/* Top Header & Quick Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Real-time analytics, course enrollment tracking, and digital assets overview.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange("upload-course")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/25 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Upload Course</span>
          </button>

          <button
            onClick={() => onTabChange("upload-product")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            <span>Upload Product</span>
          </button>
        </div>
      </div>

      {/* 4 Metric KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {DASHBOARD_STATS.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-[#0e0e12] border border-white/10 rounded-xl p-5 hover:border-orange-500/40 transition-all shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-gray-400">
                  {stat.title}
                </span>
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white">
                  <Icon className="w-4 h-4 text-orange-400" />
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${stat.badgeColor} flex items-center gap-0.5`}>
                    <TrendingUp className="w-3 h-3" />
                    <span>{stat.change}</span>
                  </span>
                  <span className="text-[11px] text-gray-500">vs last month</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2-Column Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        
        {/* Left Column: Recent Enrollments Table */}
        <div className="lg:col-span-8 bg-[#0e0e12] border border-white/10 rounded-xl p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Recent Student Enrollments
              </h2>
              <p className="text-xs text-gray-400">
                Latest course purchases & resource downloads
              </p>
            </div>
            <button
              onClick={() => onTabChange("students")}
              className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-gray-400 border-b border-white/10">
                <tr>
                  <th className="pb-3 font-semibold">Student</th>
                  <th className="pb-3 font-semibold">Enrolled Item</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {RECENT_ENROLLMENTS.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5">
                      <div className="font-semibold text-white">{item.studentName}</div>
                      <div className="text-[11px] text-gray-500">{item.email}</div>
                    </td>
                    <td className="py-3.5">
                      <div className="text-white font-medium truncate max-w-[200px]">{item.item}</div>
                      <span className="text-[10px] text-orange-400">{item.type}</span>
                    </td>
                    <td className="py-3.5 font-bold text-white">
                      {item.amount}
                    </td>
                    <td className="py-3.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Live Batch Fill Rate & System Health */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Batch Seat Capacity */}
          <div className="bg-[#0e0e12] border border-white/10 rounded-xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white">
              Live Cohorts Fill Rate
            </h3>

            <div className="space-y-4">
              {BATCH_CAPACITIES.map((batch, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-medium truncate max-w-[180px]">
                      {batch.name}
                    </span>
                    <span className="text-orange-400 font-bold">
                      {batch.capacity}%
                    </span>
                  </div>

                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                      style={{ width: `${batch.capacity}%` }}
                    />
                  </div>

                  <div className="text-[10px] text-gray-500 text-right">
                    {batch.students} seats booked
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Status Card */}
          <div className="bg-[#0e0e12] border border-white/10 rounded-xl p-5 shadow-xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                LMS Cloud Platform Active
              </h3>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Video transcoders, Stripe checkout webhooks, and AWS CloudFront CDN are running with 99.98% uptime.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
