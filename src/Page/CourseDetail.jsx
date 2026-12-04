import React from "react";
import CourseBreadcrumb from "../components/coursedetail/CourseBreadcrumb";
import CourseOverview from "../components/coursedetail/CourseOverview";
import CourseSyllabus from "../components/coursedetail/CourseSyllabus";
import CoursePricingCard from "../components/coursedetail/CoursePricingCard";
import { COURSE_SYLLABUS } from "../data/courseDetailData";

export default function CourseDetail() {
  return (
    <div className="min-h-screen bg-[#08080a] text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <CourseBreadcrumb title="Web Dev Cohort - Live 1.0" />

        {/* 2-Column Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Course Overview & Syllabus */}
          <main className="lg:col-span-7 xl:col-span-8">
            <CourseOverview />
            <CourseSyllabus syllabus={COURSE_SYLLABUS} />
          </main>

          {/* Right Column: Pricing & Purchase Card */}
          <aside className="lg:col-span-5 xl:col-span-4 sticky top-24">
            <CoursePricingCard />
          </aside>

        </div>

      </div>
    </div>
  );
}
