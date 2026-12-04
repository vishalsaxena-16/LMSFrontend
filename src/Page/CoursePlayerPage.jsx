import React, { useState, useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen,
  StickyNote,
} from "lucide-react";
import { COURSE_SYLLABUS } from "../data/courseDetailData";
import { COURSES } from "../data/coursesData";
import LessonContentViewer from "../components/courseplayer/LessonContentViewer";
import CourseContentSidebar from "../components/courseplayer/CourseContentSidebar";
import NotesModal from "../components/courseplayer/NotesModal";

export default function CoursePlayerPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const initialSection = searchParams.get("section") || COURSE_SYLLABUS[0]?.id;
  const initialLesson = Number(searchParams.get("lesson")) || 0;

  const [activeSectionId, setActiveSectionId] = useState(initialSection);
  const [activeLessonIndex, setActiveLessonIndex] = useState(initialLesson);
  const [completedKeys, setCompletedKeys] = useState([]);
  const [showSidebar, setShowSidebar] = useState(true);
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  const course = useMemo(() => {
    return COURSES.find((c) => c.id === id) || COURSES[0];
  }, [id]);

  // Flatten all lessons for Prev / Next navigation
  const flatLessons = useMemo(() => {
    const list = [];
    COURSE_SYLLABUS.forEach((sec, chapIdx) => {
      sec.lessons.forEach((lesson, lesIdx) => {
        list.push({
          sectionId: sec.id,
          chapterIndex: chapIdx,
          sectionTitle: sec.title,
          lessonIndex: lesIdx,
          lesson,
        });
      });
    });
    return list;
  }, []);

  const currentFlatIndex = flatLessons.findIndex(
    (item) =>
      item.sectionId === activeSectionId &&
      item.lessonIndex === activeLessonIndex
  );

  const currentItem = flatLessons[currentFlatIndex] || flatLessons[0];
  const currentKey = `${currentItem.sectionId}-${currentItem.lessonIndex}`;
  const isCompleted = completedKeys.includes(currentKey);
  const backPath = id ? `/course/${id}` : "/course";

  const handleSelectLesson = (sectionId, lessonIndex) => {
    setActiveSectionId(sectionId);
    setActiveLessonIndex(lessonIndex);
  };

  const handlePrevNext = (direction) => {
    const nextIdx = currentFlatIndex + direction;
    if (nextIdx >= 0 && nextIdx < flatLessons.length) {
      const target = flatLessons[nextIdx];
      setActiveSectionId(target.sectionId);
      setActiveLessonIndex(target.lessonIndex);
    }
  };

  const toggleComplete = () => {
    setCompletedKeys((prev) =>
      prev.includes(currentKey)
        ? prev.filter((k) => k !== currentKey)
        : [...prev, currentKey]
    );
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-white pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3.5 min-w-0">
            <Link
              to={backPath}
              className="p-2.5 rounded-xl bg-[#0e0e11] border border-white/10 hover:border-cyan-500/40 text-gray-300 hover:text-white transition-colors shrink-0"
              title="Back to Course"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-cyan-400">
                {course.title}
              </p>
              <h1 className="text-base sm:text-lg font-bold text-white truncate">
                Chapter {currentItem.chapterIndex + 1}: {currentItem.sectionTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsNotesOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0e0e11] border border-white/10 hover:border-cyan-500/40 text-sm font-semibold text-gray-200 hover:text-white transition-colors cursor-pointer"
            >
              <StickyNote className="w-4 h-4 text-cyan-400" />
              <span>Notes</span>
            </button>

            <button
              onClick={() => setShowSidebar((prev) => !prev)}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0e0e11] border border-white/10 hover:border-white/25 text-xs font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              {showSidebar ? (
                <>
                  <PanelLeftClose className="w-4 h-4 text-cyan-400" />
                  <span>Hide Sidebar</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4 text-cyan-400" />
                  <span>Show Course Content</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout: Left Fixed Sidebar + Right Player */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Course Content Sidebar */}
          {showSidebar && (
            <div className="lg:col-span-4 xl:col-span-3 order-2 lg:order-1 lg:border-r lg:border-white/10 lg:pr-6 pt-6">
              <CourseContentSidebar
                syllabus={COURSE_SYLLABUS}
                activeSectionId={activeSectionId}
                activeLessonIndex={activeLessonIndex}
                completedKeys={completedKeys}
                totalLessonsCount={flatLessons.length}
                onSelectLesson={handleSelectLesson}
              />
            </div>
          )}

          {/* Right Column: Video / Resource Player & Info */}
          <main
            className={`${
              showSidebar ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12"
            } order-1 lg:order-2 pt-6`}
          >
            <LessonContentViewer
              lesson={currentItem.lesson}
              coursePath={backPath}
            />

            {/* Lecture Info & Navigation Card */}
            <div className="mt-5 p-5 sm:p-6 rounded-2xl bg-[#0e0e11] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-cyan-400">
                    Chapter {currentItem.chapterIndex + 1} • Lecture {currentItem.lessonIndex + 1}
                  </span>
                  {currentItem.lesson.isFree && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      Free Trial
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                  {currentItem.lesson.title}
                </h2>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={toggleComplete}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                    isCompleted
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                      : "bg-white/5 border-white/10 text-gray-200 hover:bg-white/10"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
                </button>

                <button
                  onClick={() => handlePrevNext(-1)}
                  disabled={currentFlatIndex === 0}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title="Previous Lecture"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handlePrevNext(1)}
                  disabled={currentFlatIndex === flatLessons.length - 1}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title="Next Lecture"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Notes Modal */}
      <NotesModal
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        courseId={course.id}
        courseTitle={course.title}
      />
    </div>
  );
}
