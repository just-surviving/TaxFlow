import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Search, Check, Loader2 } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  error?: string;
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
  id?: string;
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select an option',
      searchPlaceholder = 'Search...',
      error,
      disabled,
      isLoading,
      className,
      id,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const containerRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    const filteredOptions = React.useMemo(() => {
      if (!searchQuery) return options;
      const query = searchQuery.toLowerCase();
      return options.filter((opt) => opt.label.toLowerCase().includes(query));
    }, [options, searchQuery]);

    // Handle click outside
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
          setSearchQuery('');
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setSearchQuery('');
      } else if (event.key === 'Enter' && !isOpen) {
        setIsOpen(true);
      }
    };

    const handleSelect = (optionValue: string) => {
      onChange?.(optionValue);
      setIsOpen(false);
      setSearchQuery('');
    };

    React.useEffect(() => {
      if (isOpen && inputRef.current) {
        inputRef.current.focus();
      }
    }, [isOpen]);

    return (
      <div ref={containerRef} className={cn('relative w-full', className)}>
        <div
          ref={ref}
          id={id}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={`${id}-listbox`}
          aria-label={placeholder}
          tabIndex={disabled ? -1 : 0}
          onClick={() => !disabled && !isLoading && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          className={cn(
            'flex h-10 w-full items-center justify-between rounded-md border border-[hsl(var(--input))] bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white ring-offset-background focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2 cursor-pointer transition-all duration-200',
            disabled && 'cursor-not-allowed opacity-50',
            isLoading && 'cursor-wait',
            error && 'border-[hsl(var(--destructive))] focus:ring-[hsl(var(--destructive))]'
          )}
        >
          <span className={cn(!selectedOption && 'text-[hsl(var(--muted-foreground))]')}>
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading...
              </span>
            ) : (
              selectedOption?.label || placeholder
            )}
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 text-[hsl(var(--muted-foreground))] transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
          />
        </div>

        {isOpen && (
          <div
            id={`${id}-listbox`}
            role="listbox"
            className="absolute z-50 mt-1 w-full rounded-md border border-[hsl(var(--border))] bg-white dark:bg-gray-800 shadow-lg animate-in fade-in-0 zoom-in-95"
          >
            {/* Search input */}
            <div className="p-2 border-b border-[hsl(var(--border))]">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full rounded-md border border-[hsl(var(--input))] bg-white dark:bg-gray-700 py-2 pl-8 pr-3 text-sm text-gray-900 dark:text-white placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                />
              </div>
            </div>

            {/* Options list */}
            <div className="max-h-60 overflow-auto p-1">
              {filteredOptions.length === 0 ? (
                <div className="py-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
                  No results found
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <div
                    key={option.value}
                    role="option"
                    aria-selected={value === option.value}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2 text-sm outline-none transition-colors text-gray-900 dark:text-white',
                      'hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]',
                      value === option.value && 'bg-[hsl(var(--accent))]'
                    )}
                  >
                    <span className="flex-1">{option.label}</span>
                    {value === option.value && <Check className="h-4 w-4 text-[hsl(var(--primary))]" />}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-1.5 text-sm text-[hsl(var(--destructive))]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Select.displayName = 'Select';

export { Select };
