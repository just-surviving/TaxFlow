import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

/**
 * Error state component for failed data fetching
 */
export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-lg border border-[hsl(var(--border))] bg-white">
      <div className="rounded-full bg-[hsl(var(--destructive))]/10 p-4 mb-4">
        <AlertCircle className="h-8 w-8 text-[hsl(var(--destructive))]" />
      </div>
      <h3 className="text-lg font-semibold mb-1">Failed to load data</h3>
      <p className="text-[hsl(var(--muted-foreground))] max-w-sm mb-4">
        {message}
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      )}
    </div>
  );
};
