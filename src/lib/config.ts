export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://685013d7e7c42cfd17974a33.mockapi.io',
  apiTimeout: 10000,
  retryAttempts: 3,
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 10 * 60 * 1000, // 10 minutes
} as const;
