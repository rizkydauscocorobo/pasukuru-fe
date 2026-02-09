/**
 * Generic paginated response interface that can be reused across different data types
 * @template T The type of data items in the response
 */
export interface PaginatedResponse<T = any> {
  /** Array of data items */
  data: T[];
  /** Total number of items available */
  totalData: number;
  /** Current page number */
  currentPage: number;
  /** Number of items per page */
  limit: number;
  /** Total number of pages */
  totalPages: number;
}

/**
 * Generic single item response interface
 * @template T The type of the data item
 */
export interface SingleResponse<T = any> {
  data: T;
}

/**
 * Generic API response wrapper that includes metadata
 * @template T The type of the response data
 */
export interface ApiResponseWrapper<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: Headers;
  config: RequestInit;
  url: string;
}

/**
 * Base parameters for paginated requests
 */
export interface BasePaginationParams {
  /** Page number (default: 1) */
  page?: number;
  /** Number of items per page (default: 10) */
  limit?: number;
  /** Field name for searching */
  searchFieldName?: string;
  /** Search query string */
  searchQuery?: string;
  /** Field to order by */
  orderByField?: string;
  /** Order direction */
  orderByDirection?: 'ASC' | 'DESC';
}

/**
 * Utility type for creating repository-specific pagination parameters
 * @template T Additional parameters specific to the repository
 */
export type PaginationParams<T = {}> = BasePaginationParams & T;

/**
 * Base CRUD operation parameters
 */
export interface BaseEntityParams {
  id: string;
}

/**
 * Utility type for creating repository-specific entity parameters
 * @template T Additional parameters specific to the entity
 */
export type EntityParams<T = {}> = BaseEntityParams & T;