import type { ISpecialization } from './specializations';
import type { IAuthor, IBaseItem, TAuthorId } from './types';

export type THTMLString = string;

export type IQuestionTopic = IBaseItem;

export interface IQuestionSkill extends IBaseItem {
  specializations: ISpecialization[];
}

export interface IQuestion extends IBaseItem {
  slug: string;
  code: null;
  keywords: string[];
  longAnswer: THTMLString;
  shortAnswer: THTMLString;
  status: string;
  rate: number;
  complexity: number;
  createdById: TAuthorId;
  updatedById: TAuthorId;
  updatedBy: IAuthor;
  questionSpecializations: ISpecialization[];
  questionSkills: IQuestionSkill[];
  questionTopics: IQuestionTopic[];
}
