export interface IFiledError {
  field: string;
  message: string;
}

export interface IApiError {
  success: false;
  message: string;
  code?: string;
  errors?: IFiledError[];
}
