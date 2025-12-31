export const QUERY_KEYS = {
  TAXES: 'taxes',
  TAX: 'tax',
  COUNTRIES: 'countries',
} as const;

export const API_ENDPOINTS = {
  TAXES: '/taxes',
  COUNTRIES: '/countries',
} as const;

export const FORM_VALIDATION = {
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
} as const;

export const TOAST_MESSAGES = {
  TAX_UPDATE_SUCCESS: 'Tax updated successfully',
  TAX_UPDATE_ERROR: 'Failed to update tax. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
} as const;
