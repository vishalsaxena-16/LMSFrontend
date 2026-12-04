import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Plus,
  Trash2,
  Bold,
  Italic,
  Underline,
  Highlighter,
  Eraser,
  Undo2,
  Redo2,
  List,
  ListOrdered,
  Palette,
  FileText,
  Download,
} from "lucide-react";

const TEXT_COLORS = ["#ffffff", "#22d3ee", "#facc15", "#4ade80", "#fb7185", "#c084fc"];
const HIGHLIGHT_COLORS = [
  { label: "Yellow", value: "rgba(250, 204, 21, 0.3)" },
  { label: "Cyan", value: "rgba(34, 211, 238, 0.25)" },
  { label: "Green", value: "rgba(74, 222, 128, 0.25)" },
  { label: "Pink", value: "rgba(251, 113, 133, 0.28)" },
  { label: "None", value: "transparent" },
];

const createEmptyPage = (index) => ({
  id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
  title: `Note Page ${index}`,
  content: "",
  updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
});

export default function NotesModal({ isOpen, onClose, courseId = "default", courseTitle }) {
  const storageKey = `lms_notes_${courseId}`;
  const editorRef = useRef(null);

  const [pages, setPages] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      // Fallback to fresh page
    }
    return [createEmptyPage(1)];
  });

  const [activePageId, setActivePageId] = useState(() => pages[0]?.id);
  const [showColorMenu, setShowColorMenu] = useState(false);
  const [showHighlightMenu, setShowHighlightMenu] = useState(false);

  const activePage = pages.find((p) => p.id === activePageId) || pages[0];

  // Persist notes to localStorage whenever pages change
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(pages));
    } catch (e) {
      console.error("Failed to save notes:", e);
    }
  }, [pages, storageKey]);

  // Sync editor HTML when switching pages or opening modal
  useEffect(() => {
    if (isOpen && editorRef.current && activePage) {
      if (editorRef.current.innerHTML !== activePage.content) {
        editorRef.current.innerHTML = activePage.content || "";
      }
    }
  }, [activePageId, isOpen]);

  if (!isOpen) return null;

  const updateActivePage = (updates) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === activePage.id
          ? {
              ...page,
              ...updates,
              updatedAt: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            }
          : page
      )
    );
  };

  const handleEditorInput = () => {
    if (!editorRef.current) return;
    updateActivePage({ content: editorRef.current.innerHTML });
  };

  const runCommand = (command, value = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    handleEditorInput();
  };

  const handleAddPage = () => {
    const newPage = createEmptyPage(pages.length + 1);
    setPages((prev) => [...prev, newPage]);
    setActivePageId(newPage.id);
  };

  const handleDeletePage = (idToDelete) => {
    if (pages.length === 1) {
      const fresh = createEmptyPage(1);
      setPages([fresh]);
      setActivePageId(fresh.id);
      if (editorRef.current) editorRef.current.innerHTML = "";
      return;
    }

    const filtered = pages.filter((p) => p.id !== idToDelete);
    setPages(filtered);
    if (activePageId === idToDelete) {
      setActivePageId(filtered[0].id);
    }
  };

  const handleClearContent = () => {
    if (!editorRef.current) return;
    editorRef.current.innerHTML = "";
    updateActivePage({ content: "" });
  };

  const handleDownloadNote = () => {
    const plainText = editorRef.current?.innerText || "";
    const blob = new Blob([`${activePage.title}\n\n${plainText}`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activePage.title.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6">
      <div className="w-full max-w-5xl h-[82vh] rounded-2xl bg-[#0e0e11] border border-white/10 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-[#121216] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Course Notes</h2>
            <p className="text-xs text-gray-400 truncate max-w-md">
              {courseTitle} • Auto-saved locally
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadNote}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Download current page as .txt"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Export</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              title="Close Notes"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Pages Sidebar + Editor */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0">
          {/* Left: Pages List */}
          <div className="w-full md:w-60 border-b md:border-b-0 md:border-r border-white/10 bg-[#09090b] flex flex-col shrink-0 max-h-40 md:max-h-none">
            <div className="p-3 border-b border-white/10">
              <button
                onClick={handleAddPage}
                className="w-full py-2 px-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Page</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1">
              {pages.map((page) => {
                const isActive = page.id === activePage.id;
                return (
                  <div
                    key={page.id}
                    onClick={() => setActivePageId(page.id)}
                    className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                      isActive
                        ? "bg-cyan-500/10 border border-cyan-500/30 text-white"
                        : "hover:bg-white/[0.04] text-gray-400 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? "text-cyan-400" : "text-gray-500"
                        }`}
                      />
                      <span className="text-xs font-medium truncate">
                        {page.title || "Untitled"}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePage(page.id);
                      }}
                      className="p-1 rounded hover:bg-rose-500/20 text-gray-500 hover:text-rose-400 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all cursor-pointer"
                      title="Delete Page"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Toolbar + Content Editor */}
          <div className="flex-1 flex flex-col min-w-0 min-h-0">
            {/* Formatting Toolbar */}
            <div className="px-4 py-2.5 border-b border-white/10 bg-[#121216] flex flex-wrap items-center gap-1.5">
              {/* Undo / Redo */}
              <button
                type="button"
                onClick={() => runCommand("undo")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Undo"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => runCommand("redo")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Redo"
              >
                <Redo2 className="w-4 h-4" />
              </button>

              <span className="w-px h-4 bg-white/10 mx-1" />

              {/* Bold / Italic / Underline */}
              <button
                type="button"
                onClick={() => runCommand("bold")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Bold"
              >
                <Bold className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => runCommand("italic")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Italic"
              >
                <Italic className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => runCommand("underline")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Underline"
              >
                <Underline className="w-4 h-4" />
              </button>

              <span className="w-px h-4 bg-white/10 mx-1" />

              {/* Text Color Picker */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowColorMenu((prev) => !prev);
                    setShowHighlightMenu(false);
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 flex items-center gap-1 cursor-pointer"
                  title="Text Color"
                >
                  <Palette className="w-4 h-4 text-cyan-400" />
                </button>

                {showColorMenu && (
                  <div className="absolute top-9 left-0 bg-[#18181d] border border-white/15 rounded-xl p-2 flex items-center gap-1.5 shadow-xl z-20">
                    {TEXT_COLORS.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => {
                          runCommand("foreColor", color);
                          setShowColorMenu(false);
                        }}
                        style={{ backgroundColor: color }}
                        className="w-5 h-5 rounded-full border border-white/20 hover:scale-110 transition-transform cursor-pointer"
                        title={`Text color ${color}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Highlight Color Picker */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowHighlightMenu((prev) => !prev);
                    setShowColorMenu(false);
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 flex items-center gap-1 cursor-pointer"
                  title="Highlight Text"
                >
                  <Highlighter className="w-4 h-4 text-amber-400" />
                </button>

                {showHighlightMenu && (
                  <div className="absolute top-9 left-0 bg-[#18181d] border border-white/15 rounded-xl p-2 flex items-center gap-1.5 shadow-xl z-20">
                    {HIGHLIGHT_COLORS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          runCommand("hiliteColor", item.value);
                          setShowHighlightMenu(false);
                        }}
                        style={{
                          backgroundColor:
                            item.value === "transparent" ? "#27272a" : item.value,
                        }}
                        className="px-2 py-1 rounded text-[10px] font-semibold text-white border border-white/15 hover:scale-105 transition-transform cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span className="w-px h-4 bg-white/10 mx-1" />

              {/* Lists */}
              <button
                type="button"
                onClick={() => runCommand("insertUnorderedList")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Bullet List"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => runCommand("insertOrderedList")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Numbered List"
              >
                <ListOrdered className="w-4 h-4" />
              </button>

              <span className="w-px h-4 bg-white/10 mx-1" />

              {/* Erase Formatting & Clear Page */}
              <button
                type="button"
                onClick={() => runCommand("removeFormat")}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                title="Erase Formatting on Selection"
              >
                <Eraser className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleClearContent}
                className="ml-auto px-2.5 py-1 rounded-lg hover:bg-rose-500/15 text-xs font-semibold text-gray-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                Clear Page
              </button>
            </div>

            {/* Editable Title */}
            <div className="px-6 pt-4 pb-2 border-b border-white/5">
              <input
                type="text"
                value={activePage.title}
                onChange={(e) => updateActivePage({ title: e.target.value })}
                placeholder="Page Title..."
                className="w-full bg-transparent text-lg font-bold text-white focus:outline-none placeholder:text-gray-600"
              />
            </div>

            {/* Rich Content Area */}
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleEditorInput}
              data-placeholder="Write your lecture notes here..."
              className="flex-1 p-6 overflow-y-auto no-scrollbar text-sm text-gray-200 leading-relaxed focus:outline-none [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
