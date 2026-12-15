import React, { useState, useEffect } from "react";
import { Flame, PlusCircle, Trash2, Edit3, Save, X } from "lucide-react";
import { useTrending } from "../../hooks/useTrending";

const GRADIENT_OPTIONS = [
  { label: "Cyan & Blue", value: "from-cyan-600/30 via-blue-600/10 to-black" },
  { label: "Blue & Indigo", value: "from-blue-600/30 via-indigo-600/10 to-black" },
  { label: "Sky & Cyan", value: "from-sky-500/30 via-cyan-500/10 to-black" },
  { label: "Indigo & Blue", value: "from-indigo-500/30 via-blue-500/10 to-black" },
];

const INITIAL_SLIDE_FORM = {
  badge: "",
  title: "",
  caption: "",
  description: "",
  gradient: GRADIENT_OPTIONS[0].value,
  topics: "",
  order: 0,
  isActive: true,
};

export default function AdminTrending() {
  const {
    header,
    adminSlides,
    loading,
    getTrending,
    getAdminSlides,
    saveHeader,
    addSlide,
    editSlide,
    removeSlide,
  } = useTrending();

  const [headerForm, setHeaderForm] = useState({
    heading: "Trending",
    subHeading:
      "Latest and most Impactful Course that Combine Fresh Insights with real-world application.",
    highlightText: "Combine Fresh Insights",
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [slideForm, setSlideForm] = useState(INITIAL_SLIDE_FORM);

  useEffect(() => {
    getTrending();
    getAdminSlides();
  }, [getTrending, getAdminSlides]);

  useEffect(() => {
    if (header) {
      setHeaderForm({
        heading: header.heading || "Trending",
        subHeading: header.subHeading || "",
        highlightText: header.highlightText || "",
      });
    }
  }, [header]);

  const handleHeaderSubmit = async (e) => {
    e.preventDefault();
    await saveHeader(headerForm);
  };

  const handleOpenCreate = () => {
    setEditingId(null);
    setSlideForm(INITIAL_SLIDE_FORM);
    setShowForm(true);
  };

  const handleOpenEdit = (slide) => {
    setEditingId(slide.id);
    setSlideForm({
      badge: slide.badge || "",
      title: slide.title || "",
      caption: slide.caption || "",
      description: slide.description || "",
      gradient: slide.gradient || GRADIENT_OPTIONS[0].value,
      topics: Array.isArray(slide.topics) ? slide.topics.join(", ") : "",
      order: slide.order ?? 0,
      isActive: slide.isActive ?? true,
    });
    setShowForm(true);
  };

  const handleSlideSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...slideForm,
      order: Number(slideForm.order) || 0,
    };

    const success = editingId
      ? await editSlide(editingId, payload)
      : await addSlide(payload);

    if (success) {
      setShowForm(false);
      setEditingId(null);
      setSlideForm(INITIAL_SLIDE_FORM);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this trending slide?")) {
      await removeSlide(id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-400" />
            Manage Trending Section
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Customize homepage Trending heading text and featured carousel slides.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Trending Slide</span>
        </button>
      </div>

      {/* Section Header Editor */}
      <form
        onSubmit={handleHeaderSubmit}
        className="bg-[#0e0e12] border border-white/10 rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400">
          Section Header Text
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              Heading
            </label>
            <input
              type="text"
              required
              value={headerForm.heading}
              onChange={(e) =>
                setHeaderForm({ ...headerForm, heading: e.target.value })
              }
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              Highlight Phrase (Bold in Subheading)
            </label>
            <input
              type="text"
              value={headerForm.highlightText}
              onChange={(e) =>
                setHeaderForm({ ...headerForm, highlightText: e.target.value })
              }
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-1.5">
            Subheading
          </label>
          <textarea
            rows={2}
            required
            value={headerForm.subHeading}
            onChange={(e) =>
              setHeaderForm({ ...headerForm, subHeading: e.target.value })
            }
            className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Header</span>
          </button>
        </div>
      </form>

      {/* Slide Create / Edit Drawer */}
      {showForm && (
        <form
          onSubmit={handleSlideSubmit}
          className="bg-[#0e0e12] border border-orange-500/30 rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400">
              {editingId ? "Edit Trending Slide" : "Create Trending Slide"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Badge Label
              </label>
              <input
                type="text"
                required
                placeholder="e.g. FEATURED COHORT"
                value={slideForm.badge}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, badge: e.target.value })
                }
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Slide Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Full Stack Web & Microservices Masterclass"
                value={slideForm.title}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, title: e.target.value })
                }
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Bottom Caption
              </label>
              <input
                type="text"
                required
                placeholder="e.g. All in One Full Stack Web Development"
                value={slideForm.caption}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, caption: e.target.value })
                }
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Card Gradient Theme
              </label>
              <select
                value={slideForm.gradient}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, gradient: e.target.value })
                }
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              >
                {GRADIENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              required
              value={slideForm.description}
              onChange={(e) =>
                setSlideForm({ ...slideForm, description: e.target.value })
              }
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Topics (comma-separated)
              </label>
              <input
                type="text"
                placeholder="React & Next.js, Node.js & Express, Redis, Docker"
                value={slideForm.topics}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, topics: e.target.value })
                }
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Order
              </label>
              <input
                type="number"
                value={slideForm.order}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, order: e.target.value })
                }
                className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={slideForm.isActive}
                onChange={(e) =>
                  setSlideForm({ ...slideForm, isActive: e.target.checked })
                }
                className="accent-orange-500"
              />
              <span>Active on Homepage</span>
            </label>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              {editingId ? "Update Slide" : "Create Slide"}
            </button>
          </div>
        </form>
      )}

      {/* Existing Slides List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {loading && adminSlides.length === 0 ? (
          <p className="text-xs text-gray-400">Loading trending slides...</p>
        ) : adminSlides.length === 0 ? (
          <p className="text-xs text-gray-400">
            No slides found in database yet. Click "Add Trending Slide" to create one.
          </p>
        ) : (
          adminSlides.map((slide) => (
            <div
              key={slide.id}
              className="bg-[#0e0e12] border border-white/10 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold uppercase">
                    {slide.badge}
                  </span>
                  <span
                    className={`text-[10px] font-bold ${
                      slide.isActive ? "text-emerald-400" : "text-gray-500"
                    }`}
                  >
                    {slide.isActive ? "● Active" : "○ Hidden"}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-1">
                  {slide.title}
                </h3>
                <p className="text-xs text-gray-400 line-clamp-2 mb-3">
                  {slide.description}
                </p>

                {Array.isArray(slide.topics) && slide.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {slide.topics.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
                <span className="text-gray-500 truncate max-w-[200px]">
                  {slide.caption}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(slide)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white cursor-pointer"
                    title="Edit"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(slide.id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
