import { UIList, UIPaginationButton } from '../UI';
import style from './Pagination.module.scss';

interface IPaginationProps {
  currentPage: number;
  totalPages: number;
  goToPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

export const Pagination = ({
  currentPage,
  totalPages,
  goToPage,
  nextPage,
  prevPage,
}: IPaginationProps) => {
  const pages = Array.from({ length: totalPages }, (x: number) => x);

  return (
    <div className={style['pagination-container']}>
      <UIList gap="no-gap">
        <UIPaginationButton
          type="prev"
          onClick={prevPage}
          currentPage={currentPage}
          totalPages={totalPages}
        />
        {pages.map((_, index) => {
          const pageNum = index + 1;
          const isActive = pageNum === currentPage;
          return (
            <UIPaginationButton
              key={pageNum}
              type="number"
              onClick={() => goToPage(pageNum)}
              isActive={isActive}
            >
              {pageNum}
            </UIPaginationButton>
          );
        })}
        <UIPaginationButton
          type="next"
          onClick={nextPage}
          currentPage={currentPage}
          totalPages={totalPages}
        />
      </UIList>
    </div>
  );
};
