import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { config } from './config';
import type { Tax, UpdateTaxDTO, Country, ApiError } from '@/types';
import { API_ENDPOINTS } from './constants';

/**
 * Create axios instance with default configuration
 */
const createApiClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: config.apiBaseUrl,
    timeout: config.apiTimeout,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor
  instance.interceptors.request.use(
    (requestConfig: InternalAxiosRequestConfig) => {
      // Add timestamp to prevent caching issues
      if (requestConfig.params) {
        requestConfig.params._t = Date.now();
      }
      return requestConfig;
    },
    (error: AxiosError) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const apiError: ApiError = {
        message: 'An unexpected error occurred',
        status: error.response?.status,
      };

      if (error.response) {
        // Server responded with error
        apiError.message = getErrorMessage(error.response.status);
        apiError.status = error.response.status;
      } else if (error.request) {
        // Request was made but no response
        apiError.message = 'Network error. Please check your connection.';
        apiError.code = 'NETWORK_ERROR';
      } else {
        // Error in setting up request
        apiError.message = error.message;
      }

      return Promise.reject(apiError);
    }
  );

  return instance;
};

/**
 * Get user-friendly error message based on HTTP status
 */
const getErrorMessage = (status: number): string => {
  switch (status) {
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      return 'You are not authorized. Please log in again.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested resource was not found.';
    case 422:
      return 'Validation failed. Please check your input.';
    case 429:
      return 'Too many requests. Please try again later.';
    case 500:
      return 'Server error. Please try again later.';
    case 502:
    case 503:
    case 504:
      return 'Service temporarily unavailable. Please try again later.';
    default:
      return 'An unexpected error occurred. Please try again.';
  }
};

// Create API client instance
export const apiClient = createApiClient();

/**
 * Fetch all taxes
 */
export const getTaxes = async (): Promise<Tax[]> => {
  const response = await apiClient.get<Tax[]>(API_ENDPOINTS.TAXES);
  return response.data;
};

/**
 * Fetch a single tax by ID
 */
export const getTaxById = async (id: string): Promise<Tax> => {
  const response = await apiClient.get<Tax>(`${API_ENDPOINTS.TAXES}/${id}`);
  return response.data;
};

/**
 * Update a tax entry
 */
export const updateTax = async (id: string, data: UpdateTaxDTO): Promise<Tax> => {
  const response = await apiClient.put<Tax>(`${API_ENDPOINTS.TAXES}/${id}`, data);
  return response.data;
};

/**
 * Fetch all countries
 */
export const getCountries = async (): Promise<Country[]> => {
  const response = await apiClient.get<Country[]>(API_ENDPOINTS.COUNTRIES);
  return response.data;
};
