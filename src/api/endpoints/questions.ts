import { request } from '../client';
import type { IQuestion } from '../types/questions';
import type { ICollectionResponse } from '../types/types';

export const fetchQuestions = (collection: number, page = 1, limit = 10) =>
  request<ICollectionResponse<IQuestion>>(
    `/questions/public-questions?collection=${collection}&page=${page}&limit=${limit}`,
  );
