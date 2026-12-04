import React from "react";
import { User, BookOpen, Heart, Pencil } from "lucide-react";

export default function ProfileSidebar({ user, activeTab, onTabChange }) {
  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "courses", label: "My Access", icon: BookOpen },
    { id: "wishlist", label: "Wishlist", icon: Heart }
  ];

  return (
    <div className="space-y-8">
      {/* Avatar Profile Picture */}
      <div className="flex flex-col items-start">
        <div className="relative group cursor-pointer">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"}
            alt="Profile Avatar"
            className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border border-white/10 shadow-2xl"
          />
          <button
            className="absolute bottom-1 right-1 p-2 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer border border-black/40"
            title="Edit Avatar"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Vertical Tab Navigation */}
      <nav className="space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-5 py-3 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#f97316] text-white shadow-md font-bold"
                  : "text-gray-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

