export type TImage = string | null;

export interface IAuthor {
  id: string;
  username: string;
}

export type TAuthorId = Pick<IAuthor, 'id'>;

export interface IBaseItem<TId extends string | number = number> {
  id: TId;
  title: string;
  description: string;
  imageSrc: TImage;
  createdBy: IAuthor | null;
  createdAt: string;
  updatedAt: string;
}

export interface IPaginationResponse {
  page: number;
  limit: number;
  total: number;
}

export interface ICollectionResponse<T> extends IPaginationResponse {
  data: T[];
}
