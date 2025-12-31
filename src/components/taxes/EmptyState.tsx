import React from 'react';
import { FileX2 } from 'lucide-react';

/**
 * Empty state component when no taxes are found
 */
export const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-lg border border-[hsl(var(--border))] bg-white">
      <div className="rounded-full bg-[hsl(var(--muted))] p-4 mb-4">
        <FileX2 className="h-8 w-8 text-[hsl(var(--muted-foreground))]" />
      </div>
      <h3 className="text-lg font-semibold mb-1">No taxes found</h3>
      <p className="text-[hsl(var(--muted-foreground))] max-w-sm">
        There are no tax entries to display. Once taxes are added, they will appear here.
      </p>
    </div>
  );
};
