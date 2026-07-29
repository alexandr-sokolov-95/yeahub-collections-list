import { request } from '../client';
import type { ISpecialization } from '../types/specializations';
import type { ICollectionResponse } from '../types/types';

export const fetchSpecializations = (page = 1, limit = 100) =>
  request<ICollectionResponse<ISpecialization>>(`/specializations?page=${page}&limit=${limit}`);
