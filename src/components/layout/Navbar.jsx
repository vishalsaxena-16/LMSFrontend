import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import TechXLogo from "../common/TechXLogo";
import { 
  Code2, 
  Newspaper, 
  ShoppingBag, 
  Heart, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  User,
  BookOpen,
  LogOut,
  ChevronDown,
  ShieldCheck
} from "lucide-react";

export default function Navbar({ user, onOpenAuth, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Do not render navbar on admin routes
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
    document.documentElement.classList.toggle("dark");
  };

  const navLinks = [
    { 
      title: "Courses", 
      path: "/cohorts", 
      icon: Code2,
      activeClass: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30",
      pillBorder: "border-cyan-500/40 shadow-cyan-500/10"
    },
    { 
      title: "Blogs", 
      path: "/blog", 
      icon: Newspaper,
      activeClass: "bg-purple-600 text-white shadow-lg shadow-purple-600/30",
      pillBorder: "border-purple-500/40 shadow-purple-500/10"
    },
    { 
      title: "Products", 
      path: "/products", 
      icon: ShoppingBag,
      activeClass: "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30",
      pillBorder: "border-emerald-500/40 shadow-emerald-500/10"
    },
    { 
      title: "About Us", 
      path: "/about", 
      icon: Heart,
      activeClass: "bg-rose-500 text-white shadow-lg shadow-rose-500/30",
      pillBorder: "border-rose-500/40 shadow-rose-500/10"
    },
  ];

  const activeNav = navLinks.find((item) => location.pathname === item.path) || navLinks[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
        isScrolled
          ? "bg-[#070708]/90 backdrop-blur-xl shadow-2xl shadow-black/60"
          : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-500 ease-in-out ${
          isScrolled ? "h-20" : "h-16"
        }`}
      >
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center">
          <TechXLogo size="md" />
        </Link>

        {/* Desktop 4-Option Navigation Pill */}
        <nav
          className={`hidden md:flex items-center rounded-full transition-all duration-500 ease-in-out border backdrop-blur-xl ${
            isScrolled
              ? `px-8 py-2 gap-3 bg-black/80 ${activeNav.pillBorder} shadow-2xl scale-105`
              : "px-3 py-1.5 gap-1 bg-white/5 border-white/10 shadow-none scale-100"
          }`}
        >
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.title}
                to={item.path}
                className={`flex items-center gap-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-500 ease-in-out ${
                  isScrolled ? "px-5 py-2" : "px-3.5 py-1.5"
                } ${
                  isActive
                    ? item.activeClass
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3 relative" ref={dropdownRef}>
          
          {/* User Logged-In Dropdown OR Sign In Button */}
          {user ? (
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 bg-[#121215] border border-white/10 hover:border-orange-500/40 p-1.5 pr-3 rounded-full transition-all cursor-pointer shadow-lg group"
              >
                <img
                  src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-orange-500/30 group-hover:ring-orange-400 transition-all"
                />
                <span className="text-xs font-semibold text-white max-w-[100px] truncate hidden sm:inline-block">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-transform ${isProfileDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 top-12 w-56 bg-[#121215]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2.5 border-b border-white/10 mb-1">
                    <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                    <p className="text-sm font-bold text-white truncate">Hi, {user.name.split(" ")[0]}</p>
                  </div>

                  <div className="space-y-0.5">
                    <Link
                      to="/profile?tab=profile"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <User className="w-4 h-4 text-orange-400" />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      to="/profile?tab=courses"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span>My Access / Courses</span>
                    </Link>

                    <Link
                      to="/profile?tab=wishlist"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Heart className="w-4 h-4 text-rose-400" />
                      <span>Wishlist</span>
                    </Link>

                    <Link
                      to="/admin?tab=dashboard"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-cyan-300 hover:text-white hover:bg-cyan-500/10 transition-colors border-t border-white/5 mt-1 pt-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      <span>Admin Panel</span>
                    </Link>
                  </div>

                  <div className="border-t border-white/10 mt-1 pt-1">
                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        if (onLogout) onLogout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-orange-500/20 hover:scale-[1.02] cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Mobile Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute right-0 top-14 w-60 bg-[#121215]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 shadow-2xl z-50 md:hidden animate-in fade-in zoom-in-95 duration-150">
              <div className="flex flex-col space-y-1">
                {navLinks.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.title}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? item.activeClass
                          : "text-gray-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
