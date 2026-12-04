import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { 
  Newspaper, 
  PlusCircle, 
  Search, 
  Trash2, 
  Edit3, 
  ExternalLink, 
  Clock, 
  Calendar,
  BookOpen,
  Filter
} from "lucide-react";
import { BLOG_POSTS } from "../../data/blogsData";

export default function AdminBlogs({ onTabChange }) {
  const [blogs, setBlogs] = useState(BLOG_POSTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(BLOG_POSTS.map((b) => b.category)))];
  }, []);

  const filteredBlogs = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return blogs.filter((blog) => {
      const matchesSearch = 
        blog.title.toLowerCase().includes(term) ||
        blog.author.toLowerCase().includes(term);
      const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [blogs, searchTerm, selectedCategory]);

  const handleDeleteBlog = (id) => {
    if (window.confirm("Are you sure you want to delete this blog article?")) {
      setBlogs((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Newspaper className="w-6 h-6 text-orange-400" />
            Manage Blog Articles
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            View, edit, or publish engineering articles, guides, and architectural breakdowns.
          </p>
        </div>

        <button
          onClick={() => onTabChange("upload-blog")}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search articles by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111115] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <Filter className="w-4 h-4 text-gray-400 shrink-0 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-orange-500 text-white font-bold shadow-sm"
                    : "bg-[#111115] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-16 bg-[#111115] border border-white/10 rounded-2xl">
          <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-white mb-1">No Articles Found</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Try adjusting your search criteria or write a new article for your engineering readers.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-[#111115] border border-white/10 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group"
            >
              {/* Cover Image & Category */}
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-black/40">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-bold text-orange-400 uppercase tracking-wider">
                    {blog.category}
                  </span>
                </div>

                {/* Content Info */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-400" />
                      {blog.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-orange-400" />
                      {blog.date}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug group-hover:text-orange-300 transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              {/* Author & Actions Bar */}
              <div className="p-4 pt-0">
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={blog.authorAvatar}
                      alt={blog.author}
                      className="w-6 h-6 rounded-full object-cover border border-white/20"
                    />
                    <span className="text-[11px] font-medium text-gray-300 truncate max-w-[100px]">
                      {blog.author}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Link
                      to={`/blog/${blog.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Article Details"
                      className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-orange-500/10 hover:text-orange-400 text-gray-400 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => onTabChange("upload-blog")}
                      title="Edit Article"
                      className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDeleteBlog(blog.id)}
                      title="Delete Article"
                      className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/10 hover:text-red-400 text-gray-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
