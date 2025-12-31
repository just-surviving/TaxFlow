import React from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import { Pencil, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Tax } from '@/types';
import { truncateText } from '@/lib/utils';

interface ColumnOptions {
  onEdit: (tax: Tax) => void;
}

/**
 * Sort indicator component for column headers
 */
const SortIndicator: React.FC<{ isSorted: false | 'asc' | 'desc' }> = ({ isSorted }) => {
  if (isSorted === 'asc') {
    return <ArrowUp className="ml-1 h-4 w-4" />;
  }
  if (isSorted === 'desc') {
    return <ArrowDown className="ml-1 h-4 w-4" />;
  }
  return <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />;
};

/**
 * Creates column definitions for the tax table
 */
export const createTaxColumns = ({ onEdit }: ColumnOptions): ColumnDef<Tax>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <button
        className="flex items-center font-semibold hover:text-[hsl(var(--foreground))] transition-colors"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        aria-label="Sort by name"
      >
        Entity
        <SortIndicator isSorted={column.getIsSorted()} />
      </button>
    ),
    cell: ({ row }) => {
      const name = row.getValue<string>('name');
      return (
        <span 
          className="font-medium"
          style={{ color: 'var(--entity-text)' }}
          title={name.length > 40 ? name : undefined}
        >
          {truncateText(name, 40)}
        </span>
      );
    },
  },
  {
    accessorKey: 'gender',
    header: () => <span className="font-semibold">Gender</span>,
    cell: ({ row }) => {
      const gender = row.getValue<string>('gender');
      const colorClass = gender?.toLowerCase() === 'male' 
        ? 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/30' 
        : gender?.toLowerCase() === 'female'
        ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30'
        : 'text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-800';
      
      return gender ? (
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colorClass}`}>
          {gender}
        </span>
      ) : (
        <span className="text-gray-400 dark:text-gray-500">—</span>
      );
    },
  },
  {
    accessorKey: 'requestDate',
    header: ({ column }) => (
      <button
        className="flex items-center font-semibold hover:text-[hsl(var(--foreground))] transition-colors"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        aria-label="Sort by request date"
      >
        Request date
        <SortIndicator isSorted={column.getIsSorted()} />
      </button>
    ),
    cell: ({ row }) => {
      const date = row.getValue<string>('requestDate') || row.original.createdAt;
      if (!date) return <span style={{ color: 'var(--cell-text)' }}>—</span>;
      
      try {
        const formattedDate = new Date(date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
        return <span style={{ color: 'var(--cell-text)' }}>{formattedDate}</span>;
      } catch {
        return <span style={{ color: 'var(--cell-text)' }}>{date}</span>;
      }
    },
  },
  {
    accessorKey: 'country',
    header: ({ column }) => (
      <button
        className="flex items-center font-semibold hover:text-[hsl(var(--foreground))] transition-colors"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        aria-label="Sort by country"
      >
        Country
        <SortIndicator isSorted={column.getIsSorted()} />
      </button>
    ),
    cell: ({ row }) => {
      const country = row.getValue<string>('country');
      return (
        <span 
          style={{ color: 'var(--cell-text)' }}
          title={country && country.length > 30 ? country : undefined}
        >
          {country ? truncateText(country, 30) : '—'}
        </span>
      );
    },
  },
  {
    id: 'actions',
    header: () => <span className="font-semibold sr-only">Actions</span>,
    cell: ({ row }) => {
      const tax = row.original;
      return (
        <div className="flex items-center justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(tax)}
            className="h-8 w-8 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
            aria-label={`Edit ${tax.name}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
];
