import type { ISpecialization } from './specializations';
import type { IBaseItem } from './types';

export interface ICompany extends Omit<IBaseItem, 'createdBy'> {
  legalName: string;
  inn: string;
  kpp: string;
}

export interface ICollectionItem extends IBaseItem<string> {
  isFree: boolean;
  keywords: string[];
  specializations: ISpecialization[];
  company: ICompany | null;
  questionsCount: number;
  tasksCount: number;
}
