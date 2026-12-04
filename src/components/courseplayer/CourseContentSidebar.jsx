import React, { useState } from "react";
import {
  ChevronDown,
  Play,
  FileText,
  Code2,
  HelpCircle,
  Lock,
  CheckCircle2,
} from "lucide-react";

const getLessonIcon = (type, isActive) => {
  if (type === "pdf") {
    return <FileText className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400" : "text-purple-400"}`} />;
  }
  if (type === "code") {
    return <Code2 className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400" : "text-amber-400"}`} />;
  }
  if (type === "quiz") {
    return <HelpCircle className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400" : "text-rose-400"}`} />;
  }
  return <Play className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400 fill-cyan-400/20" : "text-gray-400"}`} />;
};

export default function CourseContentSidebar({
  syllabus,
  activeSectionId,
  activeLessonIndex,
  completedKeys = [],
  totalLessonsCount = 0,
  onSelectLesson,
}) {
  const [openChapters, setOpenChapters] = useState({
    [activeSectionId]: true,
  });

  const toggleChapter = (id) => {
    setOpenChapters((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const progressPercent = totalLessonsCount
    ? Math.round((completedKeys.length / totalLessonsCount) * 100)
    : 0;

  return (
    <aside className="flex flex-col">
      {/* Sidebar Header + Progress */}
      <div className="pb-4 mb-2 border-b border-white/10">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-bold text-white tracking-tight">
            Course Content
          </h2>
          <span className="text-xs font-semibold text-cyan-400">
            {completedKeys.length}/{totalLessonsCount} Done
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Chapters List */}
      <div className="divide-y divide-white/10">
        {syllabus.map((section, chapterIdx) => {
          const isOpen = !!openChapters[section.id];

          return (
            <div key={section.id}>
              {/* Chapter Button */}
              <button
                onClick={() => toggleChapter(section.id)}
                className="w-full py-4 px-2 flex items-center justify-between text-left hover:bg-white/[0.03] rounded-lg transition-colors cursor-pointer"
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-cyan-400">
                      Chapter {chapterIdx + 1}
                    </span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-400">
                      {section.lessonsCount}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-snug">
                    {section.title}
                  </h3>
                </div>

                <ChevronDown
                  className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-white" : ""
                  }`}
                />
              </button>

              {/* Lectures List */}
              {isOpen && (
                <div className="pb-2 space-y-0.5">
                  {section.lessons.map((lesson, lessonIdx) => {
                    const isActive =
                      section.id === activeSectionId &&
                      lessonIdx === activeLessonIndex;
                    const lessonKey = `${section.id}-${lessonIdx}`;
                    const isCompleted = completedKeys.includes(lessonKey);

                    return (
                      <button
                        key={lessonIdx}
                        onClick={() => onSelectLesson(section.id, lessonIdx)}
                        className={`w-full px-3 py-3 rounded-lg flex items-start gap-3 text-left transition-all cursor-pointer border-l-2 ${
                          isActive
                            ? "bg-cyan-500/10 border-cyan-400"
                            : "hover:bg-white/[0.03] border-transparent"
                        }`}
                      >
                        <div className="mt-0.5">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            getLessonIcon(lesson.type, isActive)
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-[13px] font-medium leading-relaxed ${
                              isActive ? "text-white font-semibold" : "text-gray-300"
                            }`}
                          >
                            <span className="text-gray-500 mr-1.5">
                              {lessonIdx + 1}.
                            </span>
                            {lesson.title}
                          </p>

                          <div className="flex items-center justify-between gap-2 mt-1.5">
                            <span className="text-xs text-gray-500">
                              {lesson.duration}
                            </span>

                            {lesson.isFree ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                                Free Trial
                              </span>
                            ) : (
                              <Lock className="w-3.5 h-3.5 text-gray-500" />
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
