import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '../api/client';

interface IFetchResult<T> {
  data: T | null;
  isLoading: boolean;
  error: ApiError | null;
}

export const useFetch = <T>(
  fetchFn: () => Promise<T>,
  initialState: T | null = null,
  deps: React.DependencyList = [],
): IFetchResult<T> => {
  const [data, setData] = useState<T | null>(initialState);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);

  const getData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchFn();
      setData(response);
    } catch (error) {
      const apiError =
        error instanceof ApiError ? error : new ApiError('Неизвестная ошибка', { type: 'http' });

      setError(apiError);
    } finally {
      setIsLoading(false);
    }
  }, [fetchFn]);

  useEffect(() => {
    getData();
  }, [fetchFn, ...deps]);

  return { data, isLoading, error };
};
