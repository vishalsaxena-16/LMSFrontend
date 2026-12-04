import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Language and Prerequisites?",
      answer:
        "The cohort is taught in a friendly mix of Hinglish (Hindi + English) so you can grasp complex architectural concepts effortlessly. Basic problem-solving or introductory programming in any language is helpful, but we cover foundational concepts from the ground up."
    },
    {
      question: "Will I get recordings if I miss a class?",
      answer:
        "Yes, absolutely! Every live session is recorded in 1080p HD and made available on your student dashboard within a few hours, along with source code repositories, class notes, and reference materials."
    },
    {
      question: "How long will I have access to the course content?",
      answer:
        "You get lifetime access to all lecture recordings, assignments, architectural diagrams, project repositories, and future curriculum additions without any recurring fees."
    },
    {
      question: "What is TECHx and community?",
      answer:
        "TECHx is our custom AI-powered interactive learning & code assistant available 24/7 to help you debug errors, optimize queries, and review your code. You also get access to our private Discord developer community for peer collaboration and live mentor doubt clearing."
    },
    {
      question: "What projects will I build?",
      answer:
        "You will build 5+ production-grade applications including an end-to-end full stack platform, distributed microservices with Kafka, Redis caching pipelines, secure OAuth2/JWT auth systems, and live cloud deployments with Docker & AWS."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative py-24 bg-[#070708] text-white border-t border-white/5 overflow-hidden">
      {/* Background Radial Glow & Ambient Lighting matching the image */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[750px] h-[350px] bg-gradient-to-b from-amber-600/15 via-orange-950/10 to-transparent blur-[120px] pointer-events-none rounded-full" />

      {/* Subtle Hexagonal / Pattern Overlay */}
      <div className="absolute top-0 inset-x-0 h-96 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Title matching exact typography from image */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white">
              Frequently asked <span className="font-serif italic font-semibold text-[#f1dec9] not-italic">Questions</span>
            </h2>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl sm:rounded-3xl transition-colors duration-300 bg-[#121215]/90 border border-white/10 hover:border-white/20 hover:bg-[#16161a] overflow-hidden backdrop-blur-sm"
              >
                {/* Accordion Header Button */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between text-left cursor-pointer transition-colors group"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-medium text-gray-200 group-hover:text-white transition-colors">
                    {faq.question}
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-gray-400 group-hover:text-white transition-transform duration-300 shrink-0 ml-4 ${isOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {/* Smooth Animated Accordion Body */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base text-gray-300 leading-relaxed border-t border-white/5">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
  );
}
