import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchCourses,
  fetchCourseByIdOrSlug,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../Services/courses";
import {
  setCoursesLoading,
  setCoursesData,
  setCourseDetail,
  setCoursesError,
} from "../store/slice/courseSlice";

export const useCourses = () => {
  const dispatch = useDispatch();
  const { courses, categories, courseDetail, loading, error } = useSelector(
    (state) => state.courses
  );

  const getCourses = useCallback(
    async (params = {}) => {
      dispatch(setCoursesLoading(true));
      try {
        const data = await fetchCourses(params);
        dispatch(setCoursesData(data));
      } catch (err) {
        dispatch(
          setCoursesError(
            err?.response?.data?.message || "Failed to load courses"
          )
        );
      }
    },
    [dispatch]
  );

  const getCourseDetail = useCallback(
    async (idOrSlug) => {
      dispatch(setCoursesLoading(true));
      try {
        const data = await fetchCourseByIdOrSlug(idOrSlug);
        dispatch(setCourseDetail(data));
      } catch (err) {
        dispatch(
          setCoursesError(
            err?.response?.data?.message || "Failed to load course details"
          )
        );
      }
    },
    [dispatch]
  );

  const addCourse = async (payload) => {
    try {
      await createCourse(payload);
      toast.success("Course created successfully!");
      await getCourses();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create course");
      return false;
    }
  };

  const editCourse = async (id, payload) => {
    try {
      await updateCourse(id, payload);
      toast.success("Course updated successfully!");
      await getCourses();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update course");
      return false;
    }
  };

  const removeCourse = async (id) => {
    try {
      await deleteCourse(id);
      toast.success("Course deleted successfully!");
      await getCourses();
      return true;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete course");
      return false;
    }
  };

  return {
    courses,
    categories,
    courseDetail,
    loading,
    error,
    getCourses,
    getCourseDetail,
    addCourse,
    editCourse,
    removeCourse,
  };
};
