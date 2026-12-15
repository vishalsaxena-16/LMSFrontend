import React from "react";
import { Link, useNavigate } from "react-router-dom";
import TechXLogo from "../common/TechXLogo";
import { 
  LayoutDashboard, 
  BookOpen, 
  UploadCloud, 
  ShoppingBag, 
  FileUp, 
  Users, 
  ShieldCheck,
  MessageSquareQuote,
  HelpCircle,
  Newspaper,
  PenTool,
  Lightbulb,
  MessageCircle,
  LogOut,
  ExternalLink,
  Flame
} from "lucide-react";

export default function AdminSidebar({ activeTab, onTabChange, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate("/");
  };

  const adminNavigation = [
    {
      group: "Overview",
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "trending", label: "Trending Section", icon: Flame }
      ]
    },
    {
      group: "Courses",
      items: [
        { id: "courses", label: "All Courses", icon: BookOpen },
        { id: "upload-course", label: "Upload Course", icon: UploadCloud }
      ]
    },
    {
      group: "Products",
      items: [
        { id: "products", label: "All Products", icon: ShoppingBag },
        { id: "upload-product", label: "Upload Product", icon: FileUp }
      ]
    },
    {
      group: "Articles",
      items: [
        { id: "blogs", label: "All Blogs", icon: Newspaper },
        { id: "upload-blog", label: "Write Blog", icon: PenTool },
        { id: "article-requests", label: "Article Requests", icon: Lightbulb }
      ]
    },
    {
      group: "Support & Community",
      items: [
        { id: "students", label: "Enrolled Students", icon: Users },
        { id: "contact-inquiries", label: "Contact Inquiries", icon: MessageCircle },
        { id: "stories", label: "Success Stories", icon: MessageSquareQuote },
        { id: "faq", label: "Manage FAQs", icon: HelpCircle }
      ]
    }
  ];

  return (
    <div className="flex flex-col justify-between min-h-full">
      {/* Top Content */}
      <div>
        {/* Brand & Exit to Website */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center">
              <TechXLogo size="sm" />
            </Link>
            <span className="text-[10px] font-black uppercase tracking-wider bg-orange-500/15 text-orange-400 border border-orange-500/30 px-1.5 py-0.5 rounded">
              CMS
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            title="Go to website"
          >
            <span>Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Admin Profile Card */}
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/5 my-3">
          <div className="relative shrink-0">
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"}
              alt="Admin"
              className="w-9 h-9 rounded-full object-cover border border-orange-500/40"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0a0a0c]" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-semibold text-white truncate">
                {user?.name || "Vishal Saxena"}
              </h2>
              <ShieldCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            </div>
            <p className="text-xs text-gray-400 truncate mt-0.5">
              {user?.email || "admin@techx.com"}
            </p>
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="space-y-3">
          {adminNavigation.map((group) => (
            <div key={group.group} className="space-y-1">
              <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                {group.group}
              </span>

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onTabChange(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md shadow-orange-500/25 font-semibold"
                          : "text-gray-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Logout Action at Bottom */}
      <div className="pt-3 border-t border-white/10 mt-3.5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
