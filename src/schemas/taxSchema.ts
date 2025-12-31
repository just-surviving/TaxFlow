import { z } from 'zod';
import { FORM_VALIDATION } from '@/lib/constants';

/**
 * Validation schema for updating a tax entry
 */
export const updateTaxSchema = z.object({
  name: z
    .string()
    .min(FORM_VALIDATION.NAME_MIN_LENGTH, `Name must be at least ${FORM_VALIDATION.NAME_MIN_LENGTH} characters`)
    .max(FORM_VALIDATION.NAME_MAX_LENGTH, `Name must be less than ${FORM_VALIDATION.NAME_MAX_LENGTH} characters`)
    .trim()
    .refine((val) => val.length > 0, 'Name is required'),
  countryId: z
    .string()
    .min(1, 'Please select a country'),
});

export type UpdateTaxFormData = z.infer<typeof updateTaxSchema>;
