# TaxFlow - Technical Documentation

## Table of Contents
1. [Problem Statement](#problem-statement)
2. [Solution Architecture](#solution-architecture)
3. [Technical Decisions](#technical-decisions)
4. [Component Architecture](#component-architecture)
5. [State Management](#state-management)
6. [API Integration](#api-integration)
7. [Styling Approach](#styling-approach)
8. [Performance Optimizations](#performance-optimizations)
9. [Challenges & Solutions](#challenges--solutions)
10. [Future Improvements](#future-improvements)

---

## Problem Statement

### Assignment Brief
Build a **production-ready tax management dashboard** for Inkle's Frontend Intern Assignment with the following requirements:

### Mandatory Requirements
1. Use `@tanstack/react-table` for data table implementation
2. Implement edit flow: Edit icon click → Modal with pre-filled data
3. Country dropdown fetching from `/countries` API
4. PUT request on save to update tax records

### Bonus Requirements
1. Dark mode implementation
2. CSV export functionality
3. Pagination support
4. Advanced filtering options

### Constraints
- Must be built with React and TypeScript
- Should follow production-grade code standards
- Must be responsive and accessible

---

## Solution Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        TaxFlow App                          │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Context   │  │   Hooks     │  │    Components       │  │
│  │   Layer     │  │   Layer     │  │    Layer            │  │
│  ├─────────────┤  ├─────────────┤  ├─────────────────────┤  │
│  │ ThemeCtx    │  │ useTaxes    │  │ TaxTable            │  │
│  │             │  │ useCountries│  │ EditTaxModal        │  │
│  │             │  │ useEditTax  │  │ UI Components       │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    API Layer (Axios)                    ││
│  │  ┌──────────┐  ┌──────────────┐  ┌──────────────────┐  ││
│  │  │ Taxes    │  │  Countries   │  │  React Query     │  ││
│  │  │ API      │  │  API         │  │  Cache           │  ││
│  │  └──────────┘  └──────────────┘  └──────────────────┘  ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    MockAPI Backend                          │
│  https://685013d7e7c42cfd17974a33.mockapi.io               │
│  ┌──────────────────┐  ┌──────────────────────────────────┐│
│  │ GET /taxes       │  │ GET /countries                   ││
│  │ PUT /taxes/:id   │  │                                  ││
│  └──────────────────┘  └──────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Directory Structure

```
src/
├── components/
│   ├── common/              # Shared/reusable components
│   │   ├── ErrorBoundary.tsx    # Error boundary for graceful error handling
│   │   ├── LoadingSpinner.tsx   # Loading state indicator
│   │   └── index.ts             # Barrel export
│   ├── taxes/               # Tax-specific components
│   │   ├── TaxTable.tsx         # Main table with all features
│   │   ├── EditTaxModal.tsx     # Edit form modal
│   │   ├── columns.tsx          # Column definitions
│   │   ├── EmptyState.tsx       # Empty data state
│   │   ├── ErrorState.tsx       # Error state display
│   │   ├── TableSkeleton.tsx    # Loading skeleton
│   │   └── index.ts             # Barrel export
│   └── ui/                  # UI primitives
│       ├── button.tsx           # Button component
│       ├── dialog.tsx           # Modal dialog
│       ├── input.tsx            # Text input
│       ├── select.tsx           # Searchable dropdown
│       ├── table.tsx            # Table primitives
│       ├── label.tsx            # Form label
│       └── index.ts             # Barrel export
├── context/
│   ├── ThemeContext.tsx     # Dark mode context provider
│   └── index.ts
├── hooks/
│   ├── useTaxes.ts          # Fetch taxes hook
│   ├── useCountries.ts      # Fetch countries hook
│   ├── useEditTax.ts        # Mutation hook for editing
│   └── index.ts
├── lib/
│   ├── api.ts               # Axios instance & API functions
│   ├── config.ts            # Environment configuration
│   ├── constants.ts         # Application constants
│   └── utils.ts             # Utility functions
├── schemas/
│   └── taxSchema.ts         # Zod validation schemas
├── types/
│   └── index.ts             # TypeScript type definitions
├── App.tsx                  # Main application component
├── main.tsx                 # Entry point
└── index.css                # Global styles
```

---

## Technical Decisions

### 1. Why @tanstack/react-table?
- **Headless UI**: Full control over rendering
- **Type Safety**: Excellent TypeScript support
- **Features**: Built-in sorting, filtering, pagination
- **Performance**: Virtualization-ready for large datasets

### 2. Why @tanstack/react-query?
- **Server State**: Separates server state from client state
- **Caching**: Automatic caching and refetching
- **Mutations**: Optimistic updates with rollback
- **DevTools**: Excellent debugging experience

### 3. Why Zod + react-hook-form?
- **Validation**: Schema-based validation at runtime
- **Type Inference**: Automatic TypeScript types from schemas
- **Performance**: Minimal re-renders
- **Integration**: First-class Zod resolver support

### 4. Why TailwindCSS?
- **Utility-First**: Rapid development
- **Dark Mode**: Built-in dark mode support
- **Customization**: Easy theming with CSS variables
- **Performance**: Only includes used styles in production

---

## Component Architecture

### Component Hierarchy

```
App
├── ThemeProvider
│   └── QueryClientProvider
│       └── ErrorBoundary
│           ├── Header
│           │   ├── Logo
│           │   └── ThemeToggle
│           ├── PageTitle
│           ├── Main
│           │   └── TaxTable
│           │       ├── SearchBar
│           │       ├── FilterPanel
│           │       ├── ExportButton
│           │       ├── Table
│           │       │   ├── TableHeader (with sorting)
│           │       │   └── TableBody
│           │       ├── Pagination
│           │       └── EditTaxModal
│           │           ├── DialogHeader
│           │           ├── Form
│           │           │   ├── NameInput
│           │           │   └── CountrySelect
│           │           ├── ChangePreview
│           │           └── DialogFooter
│           └── Footer
```

### Key Components

#### TaxTable
The main component managing:
- Data fetching with React Query
- Table state (sorting, filtering, pagination)
- Modal state for editing
- CSV export functionality

#### EditTaxModal
Modal component handling:
- Form state with react-hook-form
- Validation with Zod
- Country fetching and selection
- Change preview before save
- Mutation with optimistic updates

#### UI Components
Reusable primitives:
- **Button**: Variants (primary, outline, ghost), loading states
- **Dialog**: Accessible modal with backdrop
- **Input**: With error handling
- **Select**: Searchable dropdown with keyboard navigation
- **Table**: Composable table primitives

---

## State Management

### State Categories

```
┌─────────────────────────────────────────────────────────────┐
│                     State Architecture                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐     ┌──────────────────────────────┐  │
│  │  Server State    │     │      Client State            │  │
│  │  (React Query)   │     │      (React State)           │  │
│  ├──────────────────┤     ├──────────────────────────────┤  │
│  │ • Taxes data     │     │ • Table sorting              │  │
│  │ • Countries data │     │ • Table filtering            │  │
│  │ • Loading states │     │ • Pagination state           │  │
│  │ • Error states   │     │ • Modal open/close           │  │
│  │ • Mutations      │     │ • Selected tax for edit      │  │
│  └──────────────────┘     │ • Search query               │  │
│                           └──────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                  Global State                         │   │
│  │                  (React Context)                      │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ • Theme (light/dark)                                  │   │
│  │ • Persisted to localStorage                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Action → Component Handler → React Query Mutation
                                        │
                                        ▼
                               Optimistic Update (UI)
                                        │
                                        ▼
                                 API Request
                                        │
                           ┌────────────┴────────────┐
                           ▼                         ▼
                      Success                     Error
                           │                         │
                           ▼                         ▼
                   Cache Update              Rollback + Toast
                           │
                           ▼
                    UI Reflects Change
```

---

## API Integration

### API Client Setup

```typescript
// lib/api.ts
const api = axios.create({
  baseURL: config.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
});
```

### API Functions

| Function | Endpoint | Method | Description |
|----------|----------|--------|-------------|
| `taxesApi.getAll()` | `/taxes` | GET | Fetch all tax records |
| `taxesApi.update(id, data)` | `/taxes/:id` | PUT | Update a tax record |
| `countriesApi.getAll()` | `/countries` | GET | Fetch all countries |

### Query Keys

```typescript
const queryKeys = {
  taxes: ['taxes'],
  countries: ['countries'],
};
```

---

## Styling Approach

### Theme System

Using CSS custom properties for theming:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --border: 214.3 31.8% 91.4%;
  --primary: 238 84% 67%;
  /* ... */
}

.dark {
  --background: 224 71% 4%;
  --foreground: 213 31% 91%;
  --card: 224 45% 10%;
  --border: 217 33% 17%;
  /* ... */
}
```

### Dark Mode Implementation

1. **System Detection**: Uses `prefers-color-scheme` media query
2. **User Preference**: Stored in localStorage
3. **Toggle**: Theme context with toggleTheme function
4. **Application**: `dark` class on `<html>` element

---

## Performance Optimizations

### Build Optimizations

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'query-vendor': ['@tanstack/react-query'],
          'table-vendor': ['@tanstack/react-table'],
          'form-vendor': ['react-hook-form', '@hookform/resolvers', 'zod'],
          'ui': ['lucide-react', 'sonner'],
        },
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
});
```

### Runtime Optimizations

1. **Code Splitting**: Lazy loading of TaxTable component
2. **Memoization**: useMemo for column definitions and computed values
3. **Callback Stability**: useCallback for event handlers
4. **Virtual Scrolling Ready**: Table structure supports virtualization

### Bundle Size

| Chunk | Size (gzip) |
|-------|-------------|
| react-vendor | 3.95 KB |
| query-vendor | 10.49 KB |
| table-vendor | 13.35 KB |
| form-vendor | 23.91 KB |
| ui | 19.49 KB |
| main | 61.83 KB |
| **Total** | **~133 KB** |

---

## Challenges & Solutions

### Challenge 1: Dark Mode Text Visibility
**Problem**: Text was barely visible in both light and dark modes after initial implementation.

**Solution**: Used inline styles with runtime theme detection to ensure proper contrast ratios.

```typescript
const isDark = document.documentElement.classList.contains('dark');
style={{ color: isDark ? '#ffffff' : '#000000' }}
```

### Challenge 2: Select Dropdown Accessibility
**Problem**: Native select didn't support search functionality; custom select needed proper ARIA attributes.

**Solution**: Built custom Select component with:
- `role="combobox"` and `role="listbox"`
- Keyboard navigation (Arrow keys, Enter, Escape)
- Focus management
- Screen reader support

### Challenge 3: Form State Sync with Modal
**Problem**: Form data wasn't syncing when switching between different tax records.

**Solution**: Used useEffect to reset form when tax prop or modal state changes:

```typescript
useEffect(() => {
  if (tax && open) {
    reset({ name: tax.name, countryId: tax.countryId });
  }
}, [tax, open, reset]);
```

### Challenge 4: Optimistic Updates with Rollback
**Problem**: UI needed instant feedback but also needed to handle API failures.

**Solution**: Used React Query's mutation with optimistic updates:

```typescript
onMutate: async (newData) => {
  await queryClient.cancelQueries({ queryKey: ['taxes'] });
  const previous = queryClient.getQueryData(['taxes']);
  queryClient.setQueryData(['taxes'], (old) => /* update */);
  return { previous };
},
onError: (err, vars, context) => {
  queryClient.setQueryData(['taxes'], context?.previous);
},
```

---

## Future Improvements

### Short-term
- [ ] Add unit tests with Vitest
- [ ] Add E2E tests with Playwright
- [ ] Implement virtual scrolling for large datasets
- [ ] Add keyboard shortcuts for common actions

### Long-term
- [ ] Add batch editing capability
- [ ] Implement real-time updates with WebSockets
- [ ] Add data visualization (charts, graphs)
- [ ] Multi-language support (i18n)

---

## Screenshots

### Dashboard (Light Mode)
![Light Mode](./screenshots/light-mode.png)

### Dashboard (Dark Mode)
![Dark Mode](./screenshots/dark-mode.png)

### Edit Modal (Light Mode)
![Edit Modal Light](./screenshots/edit-modal.png)

### Edit Modal with Country Search
![Edit Modal Search](./screenshots/edit-modal-search.png)

---

## Conclusion

TaxFlow demonstrates a production-ready approach to building a tax management dashboard with:
- Clean, maintainable code architecture
- Comprehensive feature implementation
- Performance optimizations
- Accessibility compliance
- Responsive design

The project successfully implements all mandatory and bonus requirements while maintaining high code quality standards suitable for a production environment.

---

*Documentation prepared by Abinav for Inkle Frontend Intern Assignment*
