import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchFaqs, createFaq, updateFaq, deleteFaq } from "../Services/faqs";
import { setFaqsLoading, setFaqs, setFaqsError } from "../store/slice/faqSlice";

export const useFaqs = () => {
  const dispatch = useDispatch();
  const { faqs, loading, error } = useSelector((state) => state.faqs);

  const getFaqs = useCallback(async () => {
    dispatch(setFaqsLoading(true));
    try {
      const data = await fetchFaqs();
      dispatch(setFaqs(data));
    } catch (err) {
      dispatch(
        setFaqsError(err?.response?.data?.message || "Failed to load FAQs")
      );
    }
  }, [dispatch]);

  const addFaq = async (payload) => {
    try {
      await createFaq(payload);
      toast.success("FAQ added!");
      await getFaqs();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add FAQ");
      return false;
    }
  };

  const editFaq = async (id, payload) => {
    try {
      await updateFaq(id, payload);
      toast.success("FAQ updated!");
      await getFaqs();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update FAQ");
      return false;
    }
  };

  const removeFaq = async (id) => {
    try {
      await deleteFaq(id);
      toast.success("FAQ deleted!");
      await getFaqs();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete FAQ");
      return false;
    }
  };

  return {
    faqs,
    loading,
    error,
    getFaqs,
    addFaq,
    editFaq,
    removeFaq,
  };
};
