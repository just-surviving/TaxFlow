/**
 * Country entity from the API
 */
export interface Country {
  id: string;
  name: string;
  country?: string;
}

/**
 * Generic API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  status: number;
}

/**
 * API error response
 */
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
}
