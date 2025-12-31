import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  Button,
  Input,
  Label,
  Select,
  type SelectOption,
} from '@/components/ui';
import { useCountries, useEditTax } from '@/hooks';
import { updateTaxSchema, type UpdateTaxFormData } from '@/schemas/taxSchema';
import type { Tax } from '@/types';

interface EditTaxModalProps {
  tax: Tax | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Modal component for editing a tax entry with change preview
 */
export const EditTaxModal: React.FC<EditTaxModalProps> = ({ tax, open, onOpenChange }) => {
  const { data: countries, isLoading: isLoadingCountries } = useCountries();
  
  const editTaxMutation = useEditTax({
    onSuccess: () => {
      onOpenChange(false);
    },
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<UpdateTaxFormData>({
    resolver: zodResolver(updateTaxSchema),
    defaultValues: {
      name: '',
      countryId: '',
    },
  });

  // Watch form values for change preview
  const watchedName = watch('name');
  const watchedCountryId = watch('countryId');

  // Reset form when tax changes or modal opens
  React.useEffect(() => {
    if (tax && open) {
      reset({
        name: tax.name || '',
        countryId: tax.countryId || '',
      });
    }
  }, [tax, open, reset]);

  const countryOptions: SelectOption[] = React.useMemo(() => {
    if (!countries) return [];
    return countries.map((country) => ({
      value: country.id,
      label: country.name,
    }));
  }, [countries]);

  // Get country name by ID
  const getCountryName = React.useCallback((id: string) => {
    return countries?.find((c) => c.id === id)?.name || '';
  }, [countries]);

  // Check if there are actual changes
  const hasNameChange = tax && watchedName !== tax.name;
  const hasCountryChange = tax && watchedCountryId !== tax.countryId;
  const hasChanges = hasNameChange || hasCountryChange;

  const onSubmit = async (data: UpdateTaxFormData) => {
    if (!tax) return;

    const selectedCountry = countries?.find((c) => c.id === data.countryId);
    
    await editTaxMutation.mutateAsync({
      id: tax.id,
      data: {
        name: data.name,
        country: selectedCountry?.name || '',
        countryId: data.countryId,
      },
    });
  };

  const handleClose = () => {
    if (!editTaxMutation.isPending) {
      onOpenChange(false);
    }
  };

  const isFormDisabled = isSubmitting || editTaxMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogClose />
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-lg font-semibold">Edit Customer</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="name" required className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Name
            </Label>
            <Input
              id="name"
              placeholder="Enter name"
              disabled={isFormDisabled}
              error={errors.name?.message}
              {...register('name')}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="country" required className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Country
            </Label>
            <Controller
              name="countryId"
              control={control}
              render={({ field }) => (
                <Select
                  id="country"
                  options={countryOptions}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Select a country"
                  searchPlaceholder="Search countries..."
                  disabled={isFormDisabled}
                  isLoading={isLoadingCountries}
                  error={errors.countryId?.message}
                />
              )}
            />
          </div>

          {/* Change Preview */}
          {isDirty && hasChanges && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/30 p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-amber-800 dark:text-amber-200">You're about to change:</p>
                  <ul className="text-xs text-amber-700 dark:text-amber-300 space-y-1">
                    {hasNameChange && (
                      <li>
                        <span className="font-medium">Name:</span>{' '}
                        <span className="line-through text-amber-600 dark:text-amber-400">{tax?.name}</span>
                        {' → '}
                        <span className="font-medium text-amber-900 dark:text-amber-100">{watchedName}</span>
                      </li>
                    )}
                    {hasCountryChange && (
                      <li>
                        <span className="font-medium">Country:</span>{' '}
                        <span className="line-through text-amber-600 dark:text-amber-400">
                          {tax?.countryId ? getCountryName(tax.countryId) : tax?.country}
                        </span>
                        {' → '}
                        <span className="font-medium text-amber-900 dark:text-amber-100">
                          {getCountryName(watchedCountryId)}
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isFormDisabled}
              className="flex-1 sm:flex-1 min-w-[100px]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={editTaxMutation.isPending}
              loadingText="Saving..."
              disabled={isFormDisabled || !isDirty}
              className="flex-1 sm:flex-1 min-w-[100px]"
            >
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
