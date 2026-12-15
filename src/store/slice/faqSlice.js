import { createSlice } from "@reduxjs/toolkit";

const faqSlice = createSlice({
  name: "faqs",
  initialState: {
    faqs: [],
    loading: false,
    error: null,
  },
  reducers: {
    setFaqsLoading: (state, action) => {
      state.loading = action.payload;
      state.error = null;
    },
    setFaqs: (state, action) => {
      state.loading = false;
      state.faqs = action.payload || [];
    },
    setFaqsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { setFaqsLoading, setFaqs, setFaqsError } = faqSlice.actions;

export default faqSlice.reducer;
