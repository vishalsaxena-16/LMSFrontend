import React, { useEffect } from "react";
import { Star } from "lucide-react";
import { useStories } from "../../hooks/useStories";

const FALLBACK_STORIES = [
  {
    id: 1,
    name: "Aman Sharma",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "The microservices and system design projects in this cohort were a complete game changer for me. Mentors reviewed every single line of my PRs and guided me to think like a staff engineer.",
  },
  {
    id: 2,
    name: "Priya Patel",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "College taught us theoretical concepts, but this platform taught us production-grade React, state management, and real performance optimization. The mock interviews gave me insane confidence.",
  },
  {
    id: 3,
    name: "Rohan Verma",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote:
      "If you want to move beyond CRUD apps and actually learn how high-scale distributed systems, Kafka queues, and Redis caching work in production, this cohort is second to none.",
  },
];

export default function TestimonialsSection() {
  const { stories, getStories } = useStories();

  useEffect(() => {
    getStories();
  }, [getStories]);

  const testimonials = stories.length > 0 ? stories : FALLBACK_STORIES;

  return (
    <section
      id="reviews"
      className="relative py-20 bg-[#070708] text-white border-t border-white/5 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-orange-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Learner Success Stories
          </h2>
          <p className="text-base text-gray-400 font-normal">
            Real feedback from developers who built their careers with our courses.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#111114] border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300 shadow-lg group"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-300 leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <img
                  src={
                    item.image ||
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop"
                  }
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-orange-400 transition-colors">
                    {item.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
