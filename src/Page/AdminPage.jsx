import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminDashboard from "../components/admin/AdminDashboard";
import AdminCourses from "../components/admin/AdminCourses";
import AdminProducts from "../components/admin/AdminProducts";
import AdminUploadCourse from "../components/admin/AdminUploadCourse";
import AdminUploadProduct from "../components/admin/AdminUploadProduct";
import AdminBlogs from "../components/admin/AdminBlogs";
import AdminUploadBlog from "../components/admin/AdminUploadBlog";
import AdminArticleRequests from "../components/admin/AdminArticleRequests";
import AdminContactInquiries from "../components/admin/AdminContactInquiries";
import AdminStories from "../components/admin/AdminStories";
import AdminFaq from "../components/admin/AdminFaq";
import AdminStudents from "../components/admin/AdminStudents";
import AdminTrending from "../components/admin/AdminTrending";

export default function AdminPage({ user, onLogout }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "dashboard";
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

  return (
    <div className="min-h-screen bg-[#070708] text-white flex flex-col lg:flex-row">
      {/* Left Sidebar for Admin CMS */}
      <aside className="w-full lg:w-64 lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:h-screen z-30 bg-[#0a0a0c] border-b lg:border-b-0 lg:border-r border-white/10 p-4 shrink-0 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <AdminSidebar
          user={user}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onLogout={onLogout}
        />
      </aside>

      {/* Main CMS Content Area */}
      <main className="flex-1 lg:ml-64 min-h-screen p-6 sm:p-8 lg:p-10 min-w-0">
        <div className="max-w-[1500px]">
          {activeTab === "dashboard" && (
            <AdminDashboard onTabChange={handleTabChange} />
          )}

          {activeTab === "trending" && <AdminTrending />}

          {activeTab === "courses" && (
            <AdminCourses onTabChange={handleTabChange} />
          )}

          {activeTab === "upload-course" && (
            <AdminUploadCourse onTabChange={handleTabChange} />
          )}

          {activeTab === "products" && (
            <AdminProducts onTabChange={handleTabChange} />
          )}

          {activeTab === "upload-product" && (
            <AdminUploadProduct onTabChange={handleTabChange} />
          )}

          {activeTab === "blogs" && (
            <AdminBlogs onTabChange={handleTabChange} />
          )}

          {activeTab === "upload-blog" && (
            <AdminUploadBlog onTabChange={handleTabChange} />
          )}

          {activeTab === "article-requests" && (
            <AdminArticleRequests />
          )}

          {activeTab === "students" && (
            <AdminStudents />
          )}

          {activeTab === "contact-inquiries" && (
            <AdminContactInquiries />
          )}

          {activeTab === "stories" && (
            <AdminStories />
          )}

          {activeTab === "faq" && (
            <AdminFaq />
          )}
        </div>
      </main>
    </div>
  );
}

