import React from "react";
import { Link } from "react-router-dom";

export default function CourseBreadcrumb({ title = "Web Dev Cohort - Live 1.0" }) {
  return (
    <nav className="flex items-center flex-wrap gap-2 text-xs font-semibold tracking-wider mb-6">
      <Link to="/" className="text-cyan-400 hover:underline">
        STORE
      </Link>
      <span className="text-gray-500">/</span>
      <Link to="/cohorts" className="text-cyan-400 hover:underline">
        COURSES
      </Link>
      <span className="text-gray-500">/</span>
      <span className="text-gray-400">DETAIL</span>
      <span className="text-gray-500">/</span>
      <span className="text-gray-300 uppercase truncate max-w-xs">
        {title}
      </span>
    </nav>
  );
}

