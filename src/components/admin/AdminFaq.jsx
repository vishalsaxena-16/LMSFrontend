import React, { useState, useEffect } from "react";
import { PlusCircle, Trash2, HelpCircle, ChevronDown } from "lucide-react";
import { useFaqs } from "../../hooks/useFaqs";

const INITIAL_FAQ_FORM = {
  question: "",
  answer: ""
};

export default function AdminFaq() {
  const { faqs, loading, getFaqs, addFaq, removeFaq } = useFaqs();
  const [isAdding, setIsAdding] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FAQ_FORM);

  useEffect(() => {
    getFaqs();
  }, [getFaqs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddFaq = async (e) => {
    e.preventDefault();
    if (!formData.question.trim() || !formData.answer.trim()) return;

    const success = await addFaq({
      question: formData.question.trim(),
      answer: formData.answer.trim(),
    });

    if (success) {
      setFormData(INITIAL_FAQ_FORM);
      setIsAdding(false);
    }
  };

  const handleDeleteFaq = async (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      await removeFaq(id);
    }
  };

  const toggleAccordion = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Manage student questions and answers shown on the homepage FAQ section.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isAdding ? "Close Form" : "Add FAQ Question"}</span>
        </button>
      </div>

      {/* Add FAQ Form Drawer */}
      {isAdding && (
        <form
          onSubmit={handleAddFaq}
          className="bg-[#0e0e12] border border-orange-500/30 rounded-2xl p-6 sm:p-7 shadow-xl space-y-4"
        >
          <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Create New FAQ Entry</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Question
            </label>
            <input
              type="text"
              name="question"
              required
              placeholder="e.g. Will I get access to mentor doubt clearing calls?"
              value={formData.question}
              onChange={handleChange}
              className="w-full bg-[#121215] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Answer
            </label>
            <textarea
              name="answer"
              required
              rows={3}
              placeholder="Provide a detailed, helpful answer for prospective students..."
              value={formData.answer}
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
              Save Question
            </button>
          </div>
        </form>
      )}

      {/* FAQ Accordion List */}
      {loading && faqs.length === 0 ? (
        <p className="text-xs text-gray-400">Loading FAQs...</p>
      ) : faqs.length === 0 ? (
        <p className="text-xs text-gray-400">
          No FAQs found in database yet. Click "Add FAQ Question" to create one.
        </p>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-[#0e0e12] border border-white/10 rounded-xl overflow-hidden transition-colors"
            >
              <div
                onClick={() => toggleAccordion(faq.id)}
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors select-none"
              >
                <h3 className="text-sm font-bold text-white flex items-center gap-3">
                  <span className="text-orange-400 font-mono text-xs">Q.</span>
                  {faq.question}
                </h3>

                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteFaq(faq.id);
                    }}
                    title="Delete FAQ"
                    className="p-1 rounded text-gray-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-orange-400" : ""
                    }`}
                  />
                </div>
              </div>

              {isOpen && (
                <div className="px-5 pb-5 pt-0 text-xs text-gray-300 leading-relaxed border-t border-white/5 mt-1 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
        </div>
      )}
    </div>
  );
}
