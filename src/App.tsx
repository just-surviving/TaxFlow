import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { FileText, BarChart3, Sun, Moon } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '@/components/common';
import { ThemeProvider, useTheme } from '@/context';
import { Button } from '@/components/ui';

// Lazy load TaxTable to reduce initial bundle size
const TaxTable = lazy(() => import('@/components/taxes').then(module => ({ default: module.TaxTable })));

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

/**
 * Logo component for the app
 */
const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="relative">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-md">
        <FileText className="w-5 h-5 text-white" />
      </div>
      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center border-2 border-white dark:border-[hsl(var(--card))]">
        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    </div>
    <div>
      <h1 className="text-xl font-bold text-[hsl(var(--foreground))] tracking-tight">
        TaxFlow
      </h1>
      <p className="text-xs text-[hsl(var(--muted-foreground))] -mt-0.5">
        by Inkle
      </p>
    </div>
  </div>
);

/**
 * Theme toggle button
 */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-9 h-9 p-0"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Moon className="w-4 h-4" />
      ) : (
        <Sun className="w-4 h-4" />
      )}
    </Button>
  );
};

function AppContent() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <div className="min-h-screen bg-[hsl(var(--background))] flex flex-col">
          {/* Header */}
          <header className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] sticky top-0 z-20 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
              <div className="flex items-center justify-between">
                <Logo />
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                    <BarChart3 className="w-4 h-4" />
                    <span>Dashboard</span>
                  </div>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </header>

          {/* Page Title */}
          <div className="bg-[hsl(var(--card))] border-b border-[hsl(var(--border))]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <h2 className="text-2xl font-bold text-[hsl(var(--foreground))]">
                Tax Records
              </h2>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                Manage and edit tax entries for different countries
              </p>
            </div>
          </div>

          {/* Main content */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Suspense fallback={
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            }>
              <TaxTable />
            </Suspense>
          </main>

          {/* Footer */}
          <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  © {new Date().getFullYear()} TaxFlow by Inkle. All rights reserved.
                </p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  Made by Abinav with ❤️
                </p>
              </div>
            </div>
          </footer>
        </div>

        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'hsl(var(--background))',
              color: 'hsl(var(--foreground))',
              border: '1px solid hsl(var(--border))',
            },
          }}
        />
      </ErrorBoundary>
    </QueryClientProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
