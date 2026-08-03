// import { useState } from 'react';
import type { IPaginationResponse } from '../api/types/types';

export const usePagination = (
  paginationResponse: IPaginationResponse | null,
  currentPage = 1,
  setCurrentPage,
) => {
  const { limit = 10, total = 0 } = paginationResponse ?? {};
  //   const [currentPage, setCurrentPage] = useState<number>(page);
  const totalPages = Math.ceil(total / limit);

  const goToPage = (next: number) => {
    setCurrentPage(next);
  };

  const nextPage = () => {
    if (currentPage !== totalPages) goToPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage !== 1) goToPage(currentPage - 1);
  };

  return { totalPages, goToPage, nextPage, prevPage };
};
