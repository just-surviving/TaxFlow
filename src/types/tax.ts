/**
 * Tax entity from the API
 */
export interface Tax {
  id: string;
  name: string;
  country: string;
  countryId?: string;
  createdAt: string;
  requestDate?: string;
  gender?: string;
  entity?: string;
  tax?: number | string;
}

/**
 * Data transfer object for updating a tax
 */
export interface UpdateTaxDTO {
  name: string;
  country: string;
  countryId?: string;
}

/**
 * Tax form data for validation
 */
export interface TaxFormData {
  name: string;
  countryId: string;
}
