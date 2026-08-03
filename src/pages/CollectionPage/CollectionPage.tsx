import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { fetchCollectionItem } from '../../api/endpoints/collections';
import { useCallback, useEffect } from 'react';
import { fetchQuestions } from '../../api/endpoints/questions';

export const CollectionPage = () => {
  const { collectionId } = useParams();
  const _id = Number(collectionId);

  const fetchCollectionItemFn = useCallback(() => fetchCollectionItem(_id), [_id]);
  const { data: collectionData, isLoading: isLoadingCollection } = useFetch(fetchCollectionItemFn);

  const fetchQuestionsFn = useCallback(() => fetchQuestions(_id), [_id]);
  const { data: questionsData, isLoading: isLoadingQuestions } = useFetch(fetchQuestionsFn);

  useEffect(() => {
    console.log('Collection:', collectionData);
  }, [isLoadingCollection]);

  useEffect(() => {
    console.log('Questions:', questionsData);
  }, [isLoadingQuestions]);

  return <>{collectionId}</>;
};
