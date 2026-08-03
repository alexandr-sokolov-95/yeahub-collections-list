import { useCallback } from 'react';
import { useFetch } from './useFetch';
import { usePagination } from './usePagination';
import type { ICollectionResponse } from '../api/types/types';
import type { ApiError } from '../api/client';
import { useSearchParams } from 'react-router-dom';

interface UsePaginatedFetchResult<T> {
  items: T[] | undefined;
  isLoading: boolean;
  error: ApiError | null;
  currentPage: number;
  totalPages: number;
  goToPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

export const usePaginatedFetch = <T>(
  fetchFn: (currentPage: number, limit: number) => Promise<ICollectionResponse<T>>,
  limit: number = 10,
): UsePaginatedFetchResult<T> => {
  const [searchParams, setSearchParams] = useSearchParams({ page: '1' });
  const currentPage = Number(searchParams.get('page'));

  const setCurrentPage = useCallback(
    (next: number) => {
      setSearchParams((prev) => {
        prev.set('page', `${next}`);
        return prev;
      });
    },
    [setSearchParams],
  );

  const boundFetchFn = useCallback(
    () => fetchFn(currentPage, limit),
    [currentPage, fetchFn, limit],
  );

  const { data, isLoading, error } = useFetch(boundFetchFn);

  const { totalPages, goToPage, nextPage, prevPage } = usePagination(
    data,
    currentPage,
    setCurrentPage,
  );

  return {
    items: data?.data,
    isLoading,
    error,
    currentPage,
    totalPages,
    goToPage,
    nextPage,
    prevPage,
  };
};
