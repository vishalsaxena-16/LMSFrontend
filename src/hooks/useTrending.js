import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchTrendingPublic,
  updateTrendingHeader,
  fetchTrendingAdminSlides,
  createTrendingSlide,
  updateTrendingSlide,
  deleteTrendingSlide,
} from "../Services/trending";
import {
  setTrendingLoading,
  setTrendingData,
  setTrendingHeader,
  setAdminSlides,
  setTrendingError,
} from "../store/slice/trendingSlice";

export const useTrending = () => {
  const dispatch = useDispatch();
  const { header, slides, adminSlides, loading, error } = useSelector(
    (state) => state.trending
  );

  const getTrending = useCallback(async () => {
    dispatch(setTrendingLoading(true));
    try {
      const data = await fetchTrendingPublic();
      dispatch(setTrendingData(data));
    } catch (err) {
      dispatch(setTrendingError(err?.response?.data?.message || "Failed to load trending"));
    }
  }, [dispatch]);

  const getAdminSlides = useCallback(async () => {
    dispatch(setTrendingLoading(true));
    try {
      const data = await fetchTrendingAdminSlides();
      dispatch(setAdminSlides(data));
    } catch (err) {
      dispatch(setTrendingError(err?.response?.data?.message || "Failed to load slides"));
    }
  }, [dispatch]);

  const saveHeader = async (payload) => {
    try {
      const updated = await updateTrendingHeader(payload);
      dispatch(setTrendingHeader(updated));
      toast.success("Trending header updated!");
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update header");
      return false;
    }
  };

  const addSlide = async (payload) => {
    try {
      await createTrendingSlide(payload);
      toast.success("Trending slide added!");
      await getAdminSlides();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add slide");
      return false;
    }
  };

  const editSlide = async (id, payload) => {
    try {
      await updateTrendingSlide(id, payload);
      toast.success("Trending slide updated!");
      await getAdminSlides();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update slide");
      return false;
    }
  };

  const removeSlide = async (id) => {
    try {
      await deleteTrendingSlide(id);
      toast.success("Trending slide deleted!");
      await getAdminSlides();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete slide");
      return false;
    }
  };

  return {
    header,
    slides,
    adminSlides,
    loading,
    error,
    getTrending,
    getAdminSlides,
    saveHeader,
    addSlide,
    editSlide,
    removeSlide,
  };
};
