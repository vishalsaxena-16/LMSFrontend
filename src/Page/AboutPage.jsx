import React from "react";
import AboutHeroBanner from "../components/about/AboutHeroBanner";
import MissionGridSection from "../components/about/MissionGridSection";
import ContactFormSection from "../components/about/ContactFormSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#070708] text-white">
      {/* About Hero Banner */}
      <AboutHeroBanner />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mission & Purpose Grid */}
        <MissionGridSection />

        {/* Contact Us 2-Column Split Section */}
        <ContactFormSection />
      </main>
    </div>
  );
}
