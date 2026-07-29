const BASE_URL = 'https://api.yeatwork.ru';

type TApiErrorType = 'http' | 'parse' | 'network';

interface IApiOptions {
  status?: number;
  type: TApiErrorType;
}

export class ApiError extends Error {
  status?: number;
  type: TApiErrorType;

  constructor(message: string, { status, type }: IApiOptions) {
    super(message);
    this.status = status;
    this.type = type;
  }
}

export const request = async <T>(url: string): Promise<T> => {
  try {
    const response = await fetch(BASE_URL + url);

    if (!response.ok) {
      throw new ApiError(`Сервер вернул ${response.status}`, {
        status: response.status,
        type: 'http',
      });
    }

    try {
      return (await response.json()) as T;
    } catch (error) {
      throw new ApiError(`Не удалось прочитать ответ сервера`, {
        type: 'parse',
      });
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;

    throw new ApiError('Сервер недоступен, провертре подключение', {
      type: 'network',
    });
  }
};
