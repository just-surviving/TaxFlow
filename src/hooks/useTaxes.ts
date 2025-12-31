import { useQuery } from '@tanstack/react-query';
import { getTaxes, getTaxById } from '@/lib/api';
import { QUERY_KEYS } from '@/lib/constants';
import { config } from '@/lib/config';
import type { Tax } from '@/types';

/**
 * Hook to fetch all taxes
 */
export const useTaxes = () => {
  return useQuery<Tax[], Error>({
    queryKey: [QUERY_KEYS.TAXES],
    queryFn: getTaxes,
    staleTime: config.staleTime,
    gcTime: config.cacheTime,
    retry: config.retryAttempts,
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook to fetch a single tax by ID
 */
export const useTax = (id: string | null) => {
  return useQuery<Tax, Error>({
    queryKey: [QUERY_KEYS.TAX, id],
    queryFn: () => getTaxById(id!),
    enabled: !!id,
    staleTime: config.staleTime,
    gcTime: config.cacheTime,
    retry: config.retryAttempts,
  });
};
