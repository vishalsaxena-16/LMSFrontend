import React, { useState, useEffect } from "react";
import { PlusCircle, Star, Trash2 } from "lucide-react";
import { useStories } from "../../hooks/useStories";

const INITIAL_STORY_FORM = {
  name: "",
  image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop",
  quote: "",
  rating: 5
};

export default function AdminStories() {
  const { stories, loading, getStories, addStory, removeStory } = useStories();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState(INITIAL_STORY_FORM);

  useEffect(() => {
    getStories();
  }, [getStories]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number(value) : value
    }));
  };

  const handleAddStory = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.quote.trim()) return;

    const success = await addStory(formData);
    if (success) {
      setFormData(INITIAL_STORY_FORM);
      setIsAdding(false);
    }
  };

  const handleDeleteStory = async (id) => {
    if (window.confirm("Are you sure you want to delete this story?")) {
      await removeStory(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Learner Success Stories
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Manage student review cards and quotes displayed in the homepage section.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isAdding ? "Close Form" : "Add New Story"}</span>
        </button>
      </div>

      {/* Add Story Form Drawer */}
      {isAdding && (
        <form
          onSubmit={handleAddStory}
          className="bg-[#0e0e12] border border-orange-500/30 rounded-2xl p-6 sm:p-7 shadow-xl space-y-4"
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            Create Student Testimonial Card
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Student Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Aman Sharma"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Rating Stars
              </label>
              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
              >
                <option value={5}>5 Stars (Exceptional)</option>
                <option value={4}>4 Stars (Very Good)</option>
                <option value={3}>3 Stars (Good)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Avatar Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Review Quote
            </label>
            <textarea
              name="quote"
              required
              rows={3}
              placeholder="What did the student say about the mentorship cohort..."
              value={formData.quote}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 rounded-lg border border-white/10 text-gray-300 hover:bg-white/5 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 cursor-pointer"
            >
              Save Story
            </button>
          </div>
        </form>
      )}

      {/* Stories Grid */}
      {loading && stories.length === 0 ? (
        <p className="text-xs text-gray-400">Loading success stories...</p>
      ) : stories.length === 0 ? (
        <p className="text-xs text-gray-400">
          No stories found in database yet. Click "Add New Story" to create one.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stories.map((story) => (
          <div
            key={story.id}
            className="bg-[#0e0e12] border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-orange-500/30 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-10 h-10 rounded-full object-cover border border-orange-500/40"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">
                      {story.name}
                    </h3>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[...Array(story.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteStory(story.id)}
                  title="Delete Story"
                  className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed italic">
                "{story.quote}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
              Verified Learner Review
            </div>
          </div>
        ))}
        </div>
      )}
    </div>
  );
}
