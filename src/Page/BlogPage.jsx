import React from "react";
import BlogBanner from "../components/blog/BlogBanner";
import BlogGrid from "../components/blog/BlogGrid";
import BlogSuggestionSection from "../components/blog/BlogSuggestionSection";
import { BLOG_POSTS } from "../data/blogsData";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#070708] text-white">
      {/* Banner */}
      <BlogBanner />

      {/* Main Grid & Suggestion Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BlogGrid blogs={BLOG_POSTS} />

        {/* Suggestion Section */}
        <BlogSuggestionSection />
      </main>
    </div>
  );
}
