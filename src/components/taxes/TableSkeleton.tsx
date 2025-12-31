import React from 'react';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui';

/**
 * Skeleton loader for the tax table
 */
export const TableSkeleton: React.FC = () => {
  const rows = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="rounded-lg border border-[hsl(var(--border))] bg-white overflow-hidden shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>
              <div className="skeleton h-4 w-16 rounded" />
            </TableHead>
            <TableHead>
              <div className="skeleton h-4 w-20 rounded" />
            </TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((index) => (
            <TableRow key={index}>
              <TableCell>
                <div 
                  className="skeleton h-4 rounded" 
                  style={{ width: `${Math.random() * 30 + 50}%` }} 
                />
              </TableCell>
              <TableCell>
                <div 
                  className="skeleton h-4 rounded" 
                  style={{ width: `${Math.random() * 20 + 40}%` }} 
                />
              </TableCell>
              <TableCell>
                <div className="flex justify-end">
                  <div className="skeleton h-8 w-8 rounded" />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
