import { useEffect, useState } from 'react';
import { useSupabase, isSupabaseInitialized } from '../supabase';
import { databaseService } from './databaseService';
import type { Course, Lesson, Resource } from './databaseService';

/**
 * Hook to fetch courses
 */
export const useCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseInitialized) {
      setIsLoading(false);
      return;
    }

    const fetchCourses = async () => {
      try {
        const data = await databaseService.getCourses();
        setCourses(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch courses');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return { courses, isLoading, error };
};

/**
 * Hook to fetch lessons for a course
 */
export const useLessons = (courseId: string) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseInitialized || !courseId) {
      setIsLoading(false);
      return;
    }

    const fetchLessons = async () => {
      try {
        const data = await databaseService.getLessons(courseId);
        setLessons(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch lessons');
      } finally {
        setIsLoading(false);
      }
    };

    fetchLessons();
  }, [courseId]);

  return { lessons, isLoading, error };
};

/**
 * Hook to fetch resources
 */
export const useResources = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseInitialized) {
      setIsLoading(false);
      return;
    }

    const fetchResources = async () => {
      try {
        const data = await databaseService.getResources();
        setResources(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch resources');
      } finally {
        setIsLoading(false);
      }
    };

    fetchResources();
  }, []);

  return { resources, isLoading, error };
};

/**
 * Hook to fetch resources by category
 */
export const useResourcesByCategory = (category: string) => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseInitialized || !category) {
      setIsLoading(false);
      return;
    }

    const fetchResources = async () => {
      try {
        const data = await databaseService.getResourcesByCategory(category);
        setResources(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch resources');
      } finally {
        setIsLoading(false);
      }
    };

    fetchResources();
  }, [category]);

  return { resources, isLoading, error };
};
