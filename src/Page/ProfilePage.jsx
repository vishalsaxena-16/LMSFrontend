import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProfileSidebar from "../components/profile/ProfileSidebar";
import ProfileDetails from "../components/profile/ProfileDetails";
import ProfileAccess from "../components/profile/ProfileAccess";
import ProfileWishlist from "../components/profile/ProfileWishlist";

export default function ProfilePage({ user, setUser }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "profile";
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabFromUrl = searchParams.get("tab");
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  // Enrolled Courses & Purchased Products for "My Access"
  const myAccessItems = [
    {
      id: "web-dev-masterclass",
      type: "course",
      title: "Full Stack Web & Microservices Masterclass",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop",
      badge: "LIVE BATCH",
      rating: "4.9",
      meta: "6 Months",
      ctaText: "Continue",
      ctaLink: "/course/web-dev-masterclass"
    },
    {
      id: "interview-prep",
      type: "course",
      title: "Complete Interview Preparation Bundle",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
      badge: "DSA & SYSTEM DESIGN",
      rating: "4.8",
      meta: "4 Months",
      ctaText: "Continue",
      ctaLink: "/course/interview-prep"
    },
    {
      id: "prod-1",
      type: "product",
      title: "System Design HLD & LLD Cheat Sheet",
      badge: "CHEAT SHEET",
      meta: "PDF & Markdown Guide",
      ctaText: "Download",
      ctaLink: "#"
    }
  ];

  // Wishlist Items
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: "devops-masterclass",
      type: "course",
      title: "DevOps & Cloud Native Architecture",
      image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=800&auto=format&fit=crop",
      badge: "DEVOPS",
      rating: "4.9",
      duration: "3 Months",
      price: "₹3,999",
      originalPrice: "₹5,999"
    },
    {
      id: "backend-architecture",
      type: "course",
      title: "Node.js Microservices & Event-Driven Architecture",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
      badge: "BACKEND",
      rating: "4.8",
      duration: "3.5 Months",
      price: "₹2,499",
      originalPrice: "₹3,999"
    },
    {
      id: "prod-6",
      type: "product",
      title: "300+ Pattern-Based DSA Interview Problem Sheet",
      badge: "DSA SHEET",
      meta: "PDF & Notion Template",
      price: "₹499",
      originalPrice: "₹999"
    }
  ]);

  const handleRemoveWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#070708] text-white pt-24 pb-24">
      {/* Container aligned with Navbar max-w-7xl, synchronized sticky */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:sticky lg:top-28">
        
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 min-h-[calc(100vh-14rem)]">
          
          {/* Left Sidebar Column */}
          <aside className="lg:col-span-3 border-b border-white/10 pb-8 lg:border-b-0 lg:border-r lg:border-white/10 lg:pr-8 xl:pr-10">
            <ProfileSidebar
              user={user}
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />
          </aside>

          {/* Right Main Content Column */}
          <main className="lg:col-span-9">
            {activeTab === "profile" && (
              <ProfileDetails user={user} setUser={setUser} />
            )}

            {activeTab === "courses" && (
              <ProfileAccess items={myAccessItems} />
            )}

            {activeTab === "wishlist" && (
              <ProfileWishlist
                items={wishlistItems}
                onRemoveItem={handleRemoveWishlist}
              />
            )}
          </main>

        </div>

      </div>
    </div>
  );
}
