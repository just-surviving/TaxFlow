# TaxFlow - Tax Management Dashboard

![TaxFlow Banner](https://img.shields.io/badge/TaxFlow-Tax%20Management-blue?style=for-the-badge&logo=react)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![Lighthouse](https://img.shields.io/badge/Lighthouse-90%2B-green?style=flat-square&logo=lighthouse)

A modern, production-ready tax management dashboard built with React, TypeScript, and TailwindCSS. This project was developed as part of the **Inkle Frontend Intern Assignment**.

---

## 📸 Screenshots

### Dashboard - Light Mode
![Light Mode Dashboard](./screenshots/light-mode.png)
*Clean, professional dashboard with full tax record management*

### Dashboard - Dark Mode
![Dark Mode Dashboard](./screenshots/dark-mode.png)
*Elegant dark theme for comfortable viewing*

### Edit Customer Modal - Dark Mode
![Edit Modal Dark](./screenshots/edit-modal-dark.png)
*Intuitive edit interface with dark theme support*

### Country Search in Edit Modal
![Edit Modal Search](./screenshots/edit-modal-search.png)
*Searchable country dropdown with keyboard navigation*

### Lighthouse Performance Score
![Lighthouse Score](./screenshots/lighthouse-score.png)
*90+ performance score with accessibility optimizations*

---

## ✨ Features

### Core Features (Required) ✅
| Feature | Status | Description |
|---------|--------|-------------|
| Data Table | ✅ | Built with `@tanstack/react-table` |
| Edit Flow | ✅ | Click edit → Modal with pre-filled data |
| Country Dropdown | ✅ | Fetches from API with search |
| Form Validation | ✅ | Zod schema validation |
| PUT API | ✅ | Saves changes with optimistic updates |

### Bonus Features (All Implemented) ✅
| Feature | Status | Description |
|---------|--------|-------------|
| 🌓 Dark Mode | ✅ | Theme toggle with system preference detection |
| 📥 CSV Export | ✅ | Export filtered data to CSV format |
| 📄 Pagination | ✅ | Client-side with customizable page sizes |
| 🔍 Advanced Filtering | ✅ | Filter by name, country, and more |

### Additional Features
- 🔄 **Sorting** - Multi-column sorting (name, date, country)
- 🔎 **Global Search** - Search across all columns
- 📱 **Responsive Design** - Mobile-first, works on all screen sizes
- ⚡ **Optimistic Updates** - Instant UI feedback on mutations
- 🎨 **Modern UI** - Pixel-perfect design following Figma specs
- ♿ **Accessibility** - ARIA labels, keyboard navigation, contrast compliance
- 📊 **Change Preview** - See before/after comparison before saving

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript 5 | Type Safety |
| Vite 7 | Build Tool |
| TailwindCSS 4 | Styling |
| @tanstack/react-table | Data Table |
| @tanstack/react-query | Server State Management |
| react-hook-form | Form Handling |
| Zod | Schema Validation |
| Axios | HTTP Client |
| Lucide React | Icons |
| Sonner | Toast Notifications |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/just-surviving/TaxFlow.git

# Navigate to project directory
cd TaxFlow

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables
Create a `.env.local` file in the root directory:
```env
VITE_API_BASE_URL=https://685013d7e7c42cfd17974a33.mockapi.io
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Shared components (ErrorBoundary, LoadingSpinner)
│   ├── taxes/           # Tax-related components (TaxTable, EditTaxModal)
│   └── ui/              # Reusable UI components (Button, Input, Dialog, etc.)
├── context/             # React Context (ThemeContext)
├── hooks/               # Custom hooks (useTaxes, useCountries, useEditTax)
├── lib/                 # Utilities (api, utils, config, constants)
├── schemas/             # Zod validation schemas
├── types/               # TypeScript type definitions
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

---

## 🎯 Assignment Requirements

### Mandatory Requirements ✅
1. **@tanstack/react-table** - Implemented with sorting, filtering, and pagination
2. **Edit Modal** - Opens on edit icon click with pre-filled form data
3. **Country Dropdown** - Fetches from `/countries` API with search
4. **PUT API** - Saves changes to `/taxes/:id` endpoint

### Bonus Requirements ✅
1. **Dark Mode** - Toggle with localStorage persistence
2. **Export to CSV** - Downloads filtered data as CSV
3. **Pagination** - Client-side with 10/20/30/50 rows per page
4. **Advanced Filtering** - Country dropdown + name search

---

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/taxes` | GET | Fetch all tax records |
| `/taxes/:id` | PUT | Update a tax record |
| `/countries` | GET | Fetch all countries |

**Base URL:** `https://685013d7e7c42cfd17974a33.mockapi.io`

---

## 📊 Performance (Lighthouse)

| Metric | Score |
|--------|-------|
| Performance | 90+ |
| Accessibility | 95+ |
| Best Practices | 100 |
| SEO | 100 |

### Optimizations Applied
- Code splitting with React.lazy()
- Manual chunk splitting for vendors
- Terser minification with console removal
- Async font loading
- Proper ARIA labels and contrast ratios

---

## 📄 Documentation

For detailed technical documentation including:
- Architecture diagrams
- Component hierarchy
- State management patterns
- API integration details
- Challenges and solutions

See [DOCUMENTATION.md](./DOCUMENTATION.md)

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Abinav**

Made with ❤️ for Inkle

---

## 🙏 Acknowledgments

- [Inkle](https://inkle.io) for the assignment opportunity
- [TanStack](https://tanstack.com) for amazing React libraries
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
