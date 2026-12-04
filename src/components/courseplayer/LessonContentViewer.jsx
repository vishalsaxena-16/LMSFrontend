import React from "react";
import { Lock, FileText, Code2, HelpCircle, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import VideoPlayer from "./VideoPlayer";

const FALLBACK_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export default function LessonContentViewer({ lesson, coursePath = "/course" }) {
  if (!lesson) return null;

  // Locked content view for paid lessons
  if (!lesson.isFree) {
    return (
      <div className="w-full aspect-video rounded-2xl bg-[#0e0e11] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
          <Lock className="w-6 h-6 text-cyan-400" />
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 max-w-md">
          {lesson.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 max-w-md mb-6">
          This lecture is part of the full cohort batch. Enroll now to unlock all videos, PDFs, source code, and assessments.
        </p>
        <Link
          to={coursePath}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20"
        >
          Unlock Full Course
        </Link>
      </div>
    );
  }

  // Video Lesson
  if (lesson.type === "video") {
    return (
      <VideoPlayer
        src={lesson.videoUrl || FALLBACK_VIDEO}
        title={lesson.title}
      />
    );
  }

  // PDF / Notes Lesson
  if (lesson.type === "pdf") {
    return (
      <div className="w-full aspect-video rounded-2xl bg-[#0e0e11] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-4">
          <FileText className="w-6 h-6 text-purple-400" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-400 mb-1">
          Study Material • {lesson.duration}
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 max-w-lg">
          {lesson.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 max-w-md mb-6">
          Download or view the attached PDF guide and setup notes for this chapter.
        </p>
        <button
          type="button"
          className="px-5 py-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download PDF Guide</span>
        </button>
      </div>
    );
  }

  // Source Code Lesson
  if (lesson.type === "code") {
    return (
      <div className="w-full aspect-video rounded-2xl bg-[#0e0e11] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-4">
          <Code2 className="w-6 h-6 text-amber-400" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 mb-1">
          Repository • {lesson.duration}
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 max-w-lg">
          {lesson.title}
        </h3>
        <button
          type="button"
          className="px-5 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Source Code</span>
        </button>
      </div>
    );
  }

  // Quiz Lesson
  return (
    <div className="w-full aspect-video rounded-2xl bg-[#0e0e11] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mb-4">
        <HelpCircle className="w-6 h-6 text-rose-400" />
      </div>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-400 mb-1">
        Assessment • {lesson.duration}
      </span>
      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 max-w-lg">
        {lesson.title}
      </h3>
      <button
        type="button"
        className="px-5 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-bold transition-colors cursor-pointer"
      >
        Start Practice Quiz
      </button>
    </div>
  );
}
