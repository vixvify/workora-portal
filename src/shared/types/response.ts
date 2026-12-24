export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  status: number;
  statusCode?: string;
  message?: string;
}

export interface ApiErrorField {
  field?: string;
  code?: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  status: number;
  statusCode?: string;
  error: string;
  message?: string;
  errors?: ApiErrorField[] | Record<string, string[]>;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}
