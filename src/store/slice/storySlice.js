import { createSlice } from "@reduxjs/toolkit";

const storySlice = createSlice({
  name: "stories",
  initialState: {
    stories: [],
    loading: false,
    error: null,
  },
  reducers: {
    setStoriesLoading: (state, action) => {
      state.loading = action.payload;
      state.error = null;
    },
    setStories: (state, action) => {
      state.loading = false;
      state.stories = action.payload || [];
    },
    setStoriesError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { setStoriesLoading, setStories, setStoriesError } =
  storySlice.actions;

export default storySlice.reducer;
