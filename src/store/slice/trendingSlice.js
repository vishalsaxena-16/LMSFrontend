import { createSlice } from "@reduxjs/toolkit";

const trendingSlice = createSlice({
  name: "trending",
  initialState: {
    header: null,
    slides: [],
    adminSlides: [],
    loading: false,
    error: null,
  },
  reducers: {
    setTrendingLoading: (state, action) => {
      state.loading = action.payload;
      state.error = null;
    },
    setTrendingData: (state, action) => {
      state.loading = false;
      state.header = action.payload.header;
      state.slides = action.payload.slides || [];
    },
    setTrendingHeader: (state, action) => {
      state.header = action.payload;
    },
    setAdminSlides: (state, action) => {
      state.loading = false;
      state.adminSlides = action.payload || [];
    },
    setTrendingError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  setTrendingLoading,
  setTrendingData,
  setTrendingHeader,
  setAdminSlides,
  setTrendingError,
} = trendingSlice.actions;

export default trendingSlice.reducer;
