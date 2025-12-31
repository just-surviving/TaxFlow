import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTax } from '@/lib/api';
import { QUERY_KEYS, TOAST_MESSAGES } from '@/lib/constants';
import type { Tax, UpdateTaxDTO } from '@/types';
import { toast } from 'sonner';

interface UseEditTaxOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

/**
 * Hook to handle tax editing with optimistic updates
 */
export const useEditTax = (options?: UseEditTaxOptions) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaxDTO }) =>
      updateTax(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.TAXES] });

      // Snapshot the previous value
      const previousTaxes = queryClient.getQueryData<Tax[]>([QUERY_KEYS.TAXES]);

      // Optimistically update the cache
      if (previousTaxes) {
        queryClient.setQueryData<Tax[]>([QUERY_KEYS.TAXES], (old) =>
          old?.map((tax) =>
            tax.id === id
              ? { ...tax, name: data.name, country: data.country, countryId: data.countryId }
              : tax
          )
        );
      }

      return { previousTaxes };
    },
    onSuccess: () => {
      toast.success(TOAST_MESSAGES.TAX_UPDATE_SUCCESS);
      options?.onSuccess?.();
    },
    onError: (error: Error, _variables, context) => {
      // Rollback on error
      if (context?.previousTaxes) {
        queryClient.setQueryData([QUERY_KEYS.TAXES], context.previousTaxes);
      }
      toast.error(error.message || TOAST_MESSAGES.TAX_UPDATE_ERROR);
      options?.onError?.(error);
    },
    onSettled: () => {
      // Refetch to ensure cache is in sync
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TAXES] });
    },
  });
};
