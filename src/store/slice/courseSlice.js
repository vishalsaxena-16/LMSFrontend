import { createSlice } from "@reduxjs/toolkit";

const courseSlice = createSlice({
  name: "courses",
  initialState: {
    courses: [],
    categories: ["All"],
    courseDetail: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCoursesLoading: (state, action) => {
      state.loading = action.payload;
      state.error = null;
    },
    setCoursesData: (state, action) => {
      state.loading = false;
      state.courses = action.payload.courses || [];
      state.categories = action.payload.categories || ["All"];
    },
    setCourseDetail: (state, action) => {
      state.loading = false;
      state.courseDetail = action.payload;
    },
    setCoursesError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  setCoursesLoading,
  setCoursesData,
  setCourseDetail,
  setCoursesError,
} = courseSlice.actions;

export default courseSlice.reducer;
