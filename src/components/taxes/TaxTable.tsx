import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table';
import { Search, X, Download, Filter, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { toast } from 'sonner';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Button,
} from '@/components/ui';
import { useTaxes } from '@/hooks';
import { createTaxColumns } from './columns';
import { EditTaxModal } from './EditTaxModal';
import { TableSkeleton } from './TableSkeleton';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { exportToCSV } from '@/lib/utils';
import type { Tax } from '@/types';

/**
 * Main tax table component with data fetching, search, sorting, filtering, pagination, and export
 */
export const TaxTable: React.FC = () => {
  const [selectedTax, setSelectedTax] = React.useState<Tax | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = React.useState('');
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [showFilters, setShowFilters] = React.useState(false);

  const { data: taxes, isLoading, isError, error, refetch } = useTaxes();

  const handleEdit = React.useCallback((tax: Tax) => {
    setSelectedTax(tax);
    setIsEditModalOpen(true);
  }, []);

  const handleModalClose = React.useCallback((open: boolean) => {
    setIsEditModalOpen(open);
    if (!open) {
      // Delay clearing selected tax to allow for smooth animation
      setTimeout(() => setSelectedTax(null), 200);
    }
  }, []);

  const handleExport = React.useCallback(() => {
    if (!taxes || taxes.length === 0) {
      toast.error('No data to export');
      return;
    }

    const dataToExport = table.getFilteredRowModel().rows.map((row) => row.original);
    
    exportToCSV(
      dataToExport,
      `tax-records-${new Date().toISOString().split('T')[0]}.csv`,
      [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Name' },
        { key: 'country', header: 'Country' },
      ]
    );

    toast.success(`Exported ${dataToExport.length} records to CSV`);
  }, [taxes]);

  const columns = React.useMemo(() => createTaxColumns({ onEdit: handleEdit }), [handleEdit]);

  const table = useReactTable({
    data: taxes ?? [],
    columns,
    state: {
      sorting,
      globalFilter,
      columnFilters,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  // Get unique countries for filtering
  const uniqueCountries = React.useMemo(() => {
    if (!taxes) return [];
    return Array.from(new Set(taxes.map((tax) => tax.country))).sort();
  }, [taxes]);

  const activeFiltersCount = columnFilters.length + (globalFilter ? 1 : 0);

  // Loading state
  if (isLoading) {
    return <TableSkeleton />;
  }

  // Error state
  if (isError) {
    return (
      <ErrorState
        message={error?.message || 'Failed to load taxes'}
        onRetry={() => refetch()}
      />
    );
  }

  // Empty state (no data at all)
  if (!taxes || taxes.length === 0) {
    return <EmptyState />;
  }

  const filteredRowCount = table.getFilteredRowModel().rows.length;

  return (
    <>
      {/* Search and Filter Bar */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or country..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              aria-label="Search taxes"
            />
            {globalFilter && (
              <button
                onClick={() => setGlobalFilter('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="relative"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[10px] font-medium text-[hsl(var(--primary-foreground))]">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              disabled={filteredRowCount === 0}
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 space-y-3 animate-in slide-up">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-[hsl(var(--foreground))]">Advanced Filters</h3>
              {columnFilters.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setColumnFilters([])}
                  className="h-auto py-1 px-2 text-xs"
                >
                  Clear All
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Country Filter */}
              <div>
                <label htmlFor="country-filter" className="block text-xs font-medium text-[hsl(var(--foreground))] mb-1.5">
                  Country
                </label>
                <select
                  id="country-filter"
                  aria-label="Filter by country"
                  value={(columnFilters.find((f) => f.id === 'country')?.value as string) || ''}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value) {
                      setColumnFilters((prev) => [
                        ...prev.filter((f) => f.id !== 'country'),
                        { id: 'country', value },
                      ]);
                    } else {
                      setColumnFilters((prev) => prev.filter((f) => f.id !== 'country'));
                    }
                  }}
                  className="w-full rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                >
                  <option value="">All Countries</option>
                  {uniqueCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name Contains Filter */}
              <div>
                <label className="block text-xs font-medium text-[hsl(var(--foreground))] mb-1.5">
                  Name Contains
                </label>
                <input
                  type="text"
                  value={(columnFilters.find((f) => f.id === 'name')?.value as string) || ''}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value) {
                      setColumnFilters((prev) => [
                        ...prev.filter((f) => f.id !== 'name'),
                        { id: 'name', value },
                      ]);
                    } else {
                      setColumnFilters((prev) => prev.filter((f) => f.id !== 'name'));
                    }
                  }}
                  placeholder="Filter by name..."
                  className="w-full rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                />
              </div>
            </div>

            {/* Active Filters Summary */}
            {columnFilters.length > 0 && (
              <div className="pt-2 border-t border-[hsl(var(--border))]">
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  Showing {filteredRowCount} results with active filters
                </p>
              </div>
            )}
          </div>
        )}

        {/* Results Count */}
        {(globalFilter || columnFilters.length > 0) && (
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Showing {filteredRowCount} of {taxes.length} results
          </p>
        )}
      </div>

      <div className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden shadow-sm">
        <div className="overflow-auto max-h-[calc(100vh-400px)]">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {filteredRowCount === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-32 text-center">
                    <p className="text-[hsl(var(--muted-foreground))]">
                      {globalFilter || columnFilters.length > 0
                        ? `No results found`
                        : 'No tax records available'}
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                    className="group"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination Controls */}
        {filteredRowCount > 10 && (
          <div className="border-t border-[hsl(var(--border))] px-4 py-3 bg-[hsl(var(--muted))]/30">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Pagination Info */}
              <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                <span>
                  Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                </span>
                <span>•</span>
                <span>
                  {filteredRowCount} total {filteredRowCount === 1 ? 'record' : 'records'}
                </span>
              </div>

              {/* Page Size Selector */}
              <div className="flex items-center gap-2">
                <label htmlFor="page-size" className="text-sm text-[hsl(var(--muted-foreground))]">Rows per page:</label>
                <select
                  id="page-size"
                  aria-label="Select rows per page"
                  value={table.getState().pagination.pageSize}
                  onChange={(e) => {
                    table.setPageSize(Number(e.target.value));
                  }}
                  className="rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] py-1 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                >
                  {[10, 20, 30, 50].map((pageSize) => (
                    <option key={pageSize} value={pageSize}>
                      {pageSize}
                    </option>
                  ))}
                </select>
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}
                  className="h-8 w-8 p-0"
                  aria-label="Go to first page"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="h-8 w-8 p-0"
                  aria-label="Go to previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="h-8 w-8 p-0"
                  aria-label="Go to next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                  className="h-8 w-8 p-0"
                  aria-label="Go to last page"
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Simple Footer for non-paginated view */}
        {filteredRowCount <= 10 && (
          <div className="border-t border-[hsl(var(--border))] px-4 py-3 bg-[hsl(var(--muted))]/30">
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Total: {filteredRowCount} tax {filteredRowCount === 1 ? 'record' : 'records'}
            </p>
          </div>
        )}
      </div>

      <EditTaxModal
        tax={selectedTax}
        open={isEditModalOpen}
        onOpenChange={handleModalClose}
      />
    </>
  );
};
