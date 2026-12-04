import React, { useState, useMemo } from "react";
import CohortsBanner from "../components/cohorts/CohortsBanner";
import CohortsFilter from "../components/cohorts/CohortsFilter";
import CohortsGrid from "../components/cohorts/CohortsGrid";
import { COURSES, COURSE_CATEGORIES } from "../data/coursesData";

export default function CohortsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCohorts = useMemo(() => {
    return COURSES.filter((cohort) => {
      const matchesSearch =
        cohort.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cohort.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || cohort.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#070708] text-white">
      {/* Hero Banner */}
      <CohortsBanner />

      {/* Filter & Course Grid Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CohortsFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={COURSE_CATEGORIES}
          totalResults={filteredCohorts.length}
        />

        <CohortsGrid cohorts={filteredCohorts} />
      </main>
    </div>
  );
}
