import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ChevronDown,
  Play,
  Download,
  Code2,
  HelpCircle,
  Lock
} from "lucide-react";
import { COURSE_SYLLABUS } from "../../data/courseDetailData";

export default function CourseSyllabus({ syllabus = COURSE_SYLLABUS }) {
  const [openSections, setOpenSections] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  const handleOpenLesson = (sectionId, lessonIdx) => {
    const basePath = id ? `/course/${id}/learn` : "/course/learn";
    navigate(`${basePath}?section=${sectionId}&lesson=${lessonIdx}`);
  };

  const toggleSection = (id) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="rounded-2xl bg-[#0e0e11] border border-white/10 p-6 sm:p-8">
      {/* Syllabus Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">
          Syllabus
        </h2>
        <p className="text-xs sm:text-sm text-gray-400">
          7 Sections • 177 lessons • 20 Quizzes
        </p>
      </div>

      {/* Syllabus Accordion List */}
      <div className="divide-y divide-white/10 border-t border-b border-white/10">
        {syllabus.map((section) => {
          const isOpen = !!openSections[section.id];
          return (
            <div key={section.id}>
              {/* Section Header Button */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full py-4 sm:py-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02] px-2 rounded-lg transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <span className="text-sm font-semibold text-gray-300 font-mono pt-0.5">
                    {section.id}
                  </span>

                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {section.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">
                        {section.lessonsCount}
                      </span>

                      {section.attachmentsCount && (
                        <span className="text-xs text-gray-400">
                          {section.attachmentsCount}
                        </span>
                      )}

                      {section.trialBadge && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                          {section.trialBadge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`text-gray-400 group-hover:text-white transition-transform duration-200 ml-4 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>

              {/* Expanded Section Content */}
              {isOpen && (
                <div className="pl-2 sm:pl-8 pr-2 pb-4 pt-2 space-y-2">
                  {section.lessons.map((lesson, idx) => (
                    <div
                      key={idx}
                      className="text-xs sm:text-sm text-gray-300 p-3 rounded-xl bg-white/[0.015] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-cyan-400/80 shrink-0 ml-1" />
                        <span className="font-medium text-gray-200 truncate">
                          {lesson.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
                        {lesson.type === "video" && (
                          <button
                            onClick={() => handleOpenLesson(section.id, idx)}
                            className="px-3 py-1 rounded-md text-[11px] font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-cyan-400" />
                            <span>Play Video</span>
                          </button>
                        )}

                        {lesson.type === "pdf" && (
                          <button
                            onClick={() => handleOpenLesson(section.id, idx)}
                            className="px-3 py-1 rounded-md text-[11px] font-semibold bg-purple-500/15 text-purple-400 border border-purple-500/30 hover:bg-purple-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        )}

                        {lesson.type === "code" && (
                          <button
                            onClick={() => handleOpenLesson(section.id, idx)}
                            className="px-3 py-1 rounded-md text-[11px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>View Code</span>
                          </button>
                        )}

                        {lesson.type === "quiz" && (
                          <button
                            onClick={() => handleOpenLesson(section.id, idx)}
                            className="px-3 py-1 rounded-md text-[11px] font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>Take Quiz</span>
                          </button>
                        )}

                        {!lesson.isFree && (
                          <div className="p-1 rounded bg-white/5 border border-white/5">
                            <Lock className="w-3.5 h-3.5 text-gray-500" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

