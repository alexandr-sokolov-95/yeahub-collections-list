import { request } from '../client';
import type { ICollectionItem } from '../types/collections';
import type { ICollectionResponse } from '../types/types';

export const fetchCollectionItem = (id: number) =>
  request<ICollectionItem>(`/collections/${id}/public`);

export const fetchCollections = (page = 1, limit = 10) =>
  request<ICollectionResponse<ICollectionItem>>(
    `/collections/public?page=${page}&limit=${limit}&isFree=true`,
  );
