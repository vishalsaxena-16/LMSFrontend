import { configureStore } from "@reduxjs/toolkit";
import trendingReducer from "./slice/trendingSlice";
import storyReducer from "./slice/storySlice";
import faqReducer from "./slice/faqSlice";
import courseReducer from "./slice/courseSlice";

export const store = configureStore({
  reducer: {
    trending: trendingReducer,
    stories: storyReducer,
    faqs: faqReducer,
    courses: courseReducer,
  },
});
