import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchStories,
  createStory,
  updateStory,
  deleteStory,
} from "../Services/stories";
import {
  setStoriesLoading,
  setStories,
  setStoriesError,
} from "../store/slice/storySlice";

export const useStories = () => {
  const dispatch = useDispatch();
  const { stories, loading, error } = useSelector((state) => state.stories);

  const getStories = useCallback(async () => {
    dispatch(setStoriesLoading(true));
    try {
      const data = await fetchStories();
      dispatch(setStories(data));
    } catch (err) {
      dispatch(
        setStoriesError(err?.response?.data?.message || "Failed to load stories")
      );
    }
  }, [dispatch]);

  const addStory = async (payload) => {
    try {
      await createStory(payload);
      toast.success("Success story added!");
      await getStories();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add story");
      return false;
    }
  };

  const editStory = async (id, payload) => {
    try {
      await updateStory(id, payload);
      toast.success("Success story updated!");
      await getStories();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update story");
      return false;
    }
  };

  const removeStory = async (id) => {
    try {
      await deleteStory(id);
      toast.success("Success story deleted!");
      await getStories();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete story");
      return false;
    }
  };

  return {
    stories,
    loading,
    error,
    getStories,
    addStory,
    editStory,
    removeStory,
  };
};
