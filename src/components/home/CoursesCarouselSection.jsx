import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCourses } from "../../hooks/useCourses";

const FALLBACK_COURSES = [
  {
    id: 0,
    title: "Complete web development course",
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 1,
    title: "The Ultimate Python Bootcamp: Learn by Building 50 Projects",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Full stack generative and Agentic AI with python",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Node.js and microservices architecture masterclass",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Next.js full stack production application roadmap",
    image:
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=800&auto=format&fit=crop",
  },
];

export default function CoursesCarouselSection() {
  const scrollContainerRef = useRef(null);
  const { courses: apiCourses, getCourses } = useCourses();

  useEffect(() => {
    getCourses();
  }, [getCourses]);

  const courses = apiCourses.length > 0 ? apiCourses : FALLBACK_COURSES;

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative py-20 bg-[#070708] text-white border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-amber-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="text-left max-w-4xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
              Video Courses
            </h2>
            <p className="text-base sm:text-xl text-gray-300 font-normal leading-relaxed">
              Learn at your own pace with structured, <span className="font-semibold text-[oklch(0.954_0.038_75.164)]">High-Quality Video Lessons</span> designed to give you real-world skills and flexibility.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleScroll("left")}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all cursor-pointer backdrop-blur-md"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all cursor-pointer backdrop-blur-md"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="flex items-start gap-6 overflow-x-auto scrollbar-none pt-2 pb-4 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {courses.map((course) => (
            <Link
              to={course.slug ? `/course/${course.slug}` : "/cohorts"}
              key={course.id}
              className="flex-none w-[280px] sm:w-[340px] snap-start group cursor-pointer"
            >
              {/* Clean Image Container */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121215] border border-white/10 group-hover:border-orange-500/40 transition-colors">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Course Title */}
              <p className="mt-3 text-sm sm:text-base font-medium text-gray-300 line-clamp-2 group-hover:text-orange-400 transition-colors">
                {course.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
