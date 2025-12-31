import { useQuery } from '@tanstack/react-query';
import { getCountries } from '@/lib/api';
import { QUERY_KEYS } from '@/lib/constants';
import { config } from '@/lib/config';
import type { Country } from '@/types';

/**
 * Hook to fetch all countries
 */
export const useCountries = () => {
  return useQuery<Country[], Error>({
    queryKey: [QUERY_KEYS.COUNTRIES],
    queryFn: getCountries,
    staleTime: config.staleTime * 2, // Countries change less frequently
    gcTime: config.cacheTime * 2,
    retry: config.retryAttempts,
    refetchOnWindowFocus: false,
  });
};
