import { fetchCollections } from '../../api/endpoints/collections';
import { UICard, UIListHeader } from '../../components/UI';
import { CollectionsList, Pagination } from '../../components';
import { usePaginatedFetch } from '../../hooks/usePaginatedFetch';

export const CollectionsListPage = () => {
  const { items, isLoading, error, currentPage, totalPages, goToPage, nextPage, prevPage } =
    usePaginatedFetch(fetchCollections, 10);

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <UICard>
      <UIListHeader title="Коллекции" />
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <>
          <CollectionsList items={items} />
          {totalPages > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              goToPage={goToPage}
              nextPage={nextPage}
              prevPage={prevPage}
            />
          )}
        </>
      )}
    </UICard>
  );
};
