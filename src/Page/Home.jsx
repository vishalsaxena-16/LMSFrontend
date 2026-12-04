import React from "react";
import HeroSection from "../components/home/HeroSection";
import TrendingSection from "../components/home/TrendingSection";
import LearningStepsSection from "../components/home/LearningStepsSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import CoursesCarouselSection from "../components/home/CoursesCarouselSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import FaqSection from "../components/home/FaqSection";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <TrendingSection />
      <LearningStepsSection />
      <WhyChooseUsSection />
      <CoursesCarouselSection />
      <TestimonialsSection />
      <FaqSection />
    </div>
  );
};

export default Home;
