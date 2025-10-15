# Expense Management System - Frontend

## 📋 Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [Technologies Used](#technologies-used)
- [Installation and Setup](#installation-and-setup)
- [Features](#features)
- [Project Structure](#project-structure)
- [Tests](#tests)
- [Architectural Decisions](#architectural-decisions)

---

## 🎯 Overview

Frontend application for the expense management system developed with **Angular 20** and **TypeScript**. The application provides a modern, responsive, and intuitive user interface to manage expenses with features for creation, viewing, filtering, and data visualization.

### Key Features
- ✅ **Interactive Dashboard** with statistics and visualizations
- ✅ **Complete expense management** (creation, viewing, search)
- ✅ **Responsive interface** adapted for mobile and desktop
- ✅ **Pagination and filtering** of expense lists
- ✅ **Form validation** with clear error messages
- ✅ **Reactive state management** with RxJS
- ✅ **Modern design** with TailwindCSS

---

## 🏗️ Architecture

### Component-Based Architecture (Angular Best Practices)

```
┌─────────────────────────────────────────────────┐
│                  App Component                  │
│              (Root Component)                   │
│  - app.ts                                       │
│  - app.routes.ts (Routing)                      │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│              Feature Components                 │
│         (Smart Components / Pages)              │
│  - ExpenseDashboardComponent                    │
│  - ExpenseFormComponent                         │
│  - ExpenseDetailComponent                       │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│          Presentational Components              │
│            (Dumb Components)                    │
│  - ExpenseListComponent                         │
│  - (Other reusable components)                  │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│                  Services                       │
│            (Business Logic)                     │
│  - ExpenseService (API calls)                   │
│  - State Management                             │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│                  Models                         │
│              (Type Definitions)                 │
│  - Expense                                      │
│  - CreateExpenseRequest                         │
│  - PaginatedResponse                            │
└─────────────────────────────────────────────────┘
```

### Data Flow

```
┌─────────────┐
│    User     │
└──────┬──────┘
       │ User Action
       ▼
┌────────────────────────────────────┐
│      Smart Component               │
│  (ExpenseDashboard, ExpenseForm)   │
└──────────────┬─────────────────────┘
               │ Service Call
               ▼
┌──────────────────────────────────────────┐
│          ExpenseService                  │
│  - HTTP requests to backend API          │
│  - RxJS operators for data transform     │
│  - Error handling                        │
└──────────────┬───────────────────────────┘
               │ HTTP
               ▼
┌──────────────────────────────────────────┐
│         Backend API                      │
│  http://localhost:5000/api               │
└──────────────┬───────────────────────────┘
               │ Response
               ▼
┌──────────────────────────────────────────┐
│      Smart Component                     │
│  - Update component state                │
│  - Pass data to presentational components│
└──────────────┬───────────────────────────┘
               │ @Input()
               ▼
┌──────────────────────────────────────────┐
│    Presentational Component              │
│  (ExpenseList)                           │
│  - Display data                          │
│  - Emit events with @Output()            │
└──────────────────────────────────────────┘
```

---

## 🛠️ Technologies Used

### Core
- **Angular 20** - Frontend framework
- **TypeScript 5.8** - Programming language
- **RxJS 7.8** - Reactive programming
- **Zone.js** - Change detection

### Styling
- **TailwindCSS 3.4** - Utility-first CSS framework
- **PostCSS** - CSS transformation
- **Autoprefixer** - Browser compatibility

### Testing
- **Jasmine 5.7** - Testing framework
- **Karma 6.4** - Test runner

### Development Tools
- **Angular CLI 20** - Development tools
- **TypeScript Compiler** - TypeScript compilation
- **Prettier** - Code formatting

---

## 🚀 Installation and Setup

### Prerequisites
- **Node.js** 20+ and npm 10+
- **Backend API** must be running (see backend/README.md)

### Installation

```cmd
cd frontend
npm install
```

### Start Development Server

```cmd
npm start
```

The application will be accessible at: **http://localhost:4200**

> **Note:** The port can be configured via the `PORT` environment variable. By default, Angular uses port 4200.

### Production Build

```cmd
npm run build
```

Production files will be generated in the `dist/` folder.

### Run Tests

```cmd
npm test
```

### Watch Mode (Development)

```cmd
npm run watch
```

---

## ✨ Features

### 1. Expense Dashboard (`/`)
- **Overview** with key statistics:
  - Total expenses
  - Number of expenses
  - Average expense
  - Highest expense
- **Graphical visualization** of expenses by category
- **Recent expense list** with pagination
- **Filters** by category and search by description

### 2. Create Expense (`/expenses/new`)
- **Creation form** with validation:
  - Description (required, min 3 characters)
  - Amount (required, > 0)
  - Category (required)
  - Date (required)
- **Real-time validation** with error messages
- **API error handling**
- **Redirect** to dashboard after success

### 3. Expense Detail (`/expenses/:id`)
- **Complete display** of expense information
- **Audit history** (if implemented in backend)
- **Navigation** to list or dashboard

### 4. Responsive Design
- **Mobile-first** approach
- **Adaptive layouts** for tablets and desktop
- **Optimized navigation** for all devices

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/                    # Application components
│   │   │   ├── expense-dashboard/         # Main page with stats
│   │   │   ├── expense-form/              # Creation form
│   │   │   ├── expense-detail/            # Expense detail
│   │   │   └── expense-list/              # List with pagination
│   │   ├── services/                      # Angular services
│   │   │   ├── expense.service.ts         # API service
│   │   │   └── expense.service.spec.ts    # Service tests
│   │   ├── models/                        # TypeScript models
│   │   │   └── expense.model.ts           # Interfaces and types
│   │   ├── app.ts                         # Root component
│   │   ├── app.routes.ts                  # Route configuration
│   │   └── app.config.ts                  # App configuration
│   ├── index.html                         # HTML entry point
│   ├── main.ts                            # Application bootstrap
│   └── styles.css                         # Global styles
├── public/                                # Static assets
├── angular.json                           # Angular CLI configuration
├── package.json                           # npm dependencies
├── tailwind.config.js                     # Tailwind configuration
├── proxy.conf.js                          # API proxy configuration
├── tsconfig.json                          # TypeScript configuration
└── README.md                              # This file
```

### Component Organization

#### Smart Components (Containers)
Components that:
- Manage application state
- Communicate with services
- Contain business logic
- Examples: `ExpenseDashboardComponent`, `ExpenseFormComponent`

#### Presentational Components (Dumb)
Components that:
- Receive data via `@Input()`
- Emit events via `@Output()`
- Are reusable and testable
- Have no service dependencies
- Example: `ExpenseListComponent`

---

## 🧪 Tests

### Unit Tests

Tests cover:
- **Services**: HTTP calls, error handling, data transformation
- **Components**: Business logic, form validation
- **Models**: Types and interfaces

```cmd
npm test
```

### Testing Strategy

```typescript
// Example test structure
describe('ExpenseService', () => {
  it('should create an expense', () => {
    // Arrange
    const mockExpense = { ... };
    
    // Act
    service.createExpense(mockExpense).subscribe();
    
    // Assert
    expect(httpMock.expectOne(...)).toBeTruthy();
  });
  
  it('should handle errors gracefully', () => {
    // Error handling test
  });
});
```

---

## 🎨 Design System

### TailwindCSS
The application uses TailwindCSS for consistent and maintainable design:

#### Custom Configuration
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { ... },
        secondary: { ... }
      }
    }
  }
}
```

#### Utility Classes
- **Layouts**: `flex`, `grid`, `container`
- **Spacing**: Consistent spacing system
- **Responsive**: breakpoints `sm`, `md`, `lg`, `xl`, `2xl`
- **Components**: buttons, cards, forms

---

## 📊 State Management

### Service Pattern with RxJS

The application uses **Angular Services** with **RxJS** for state management:

```typescript
// ExpenseService manages expense state
@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private expenses$ = new BehaviorSubject<Expense[]>([]);
  
  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>('/api/expenses')
      .pipe(
        tap(expenses => this.expenses$.next(expenses)),
        catchError(this.handleError)
      );
  }
}
```

### Advantages of This Approach
- ✅ Reactive programming with RxJS
- ✅ Centralized data management
- ✅ Automatic caching with BehaviorSubject
- ✅ Unified error handling

---

## 🔌 API Integration

### Proxy Configuration
The `proxy.conf.js` file redirects API calls to the backend:

```javascript
const PROXY_CONFIG = {
  "/api": {
    "target": "http://localhost:5000",
    "secure": false,
    "changeOrigin": true
  }
};
```

### API Calls
All calls use the `ExpenseService` service:

```typescript
// GET /api/expenses?page=1&pageSize=10
getExpenses(page: number, pageSize: number): Observable<PaginatedResponse<Expense>>

// POST /api/expenses
createExpense(request: CreateExpenseRequest): Observable<Expense>

// GET /api/expenses/{id}
getExpenseById(id: string): Observable<Expense>
```

---

## 🎯 Architectural Decisions

### 1. Standalone Components
Using **standalone components** (Angular 14+):
- ✅ No need for NgModule
- ✅ Direct imports in components
- ✅ Better tree-shaking
- ✅ Simpler configuration

### 2. Signals (Angular 16+)
Using **Signals** for fine-grained reactivity:
- ✅ Optimized performance
- ✅ Granular change detection
- ✅ Simpler and more readable code

### 3. Reactive Forms
Using **Reactive Forms** for forms:
- ✅ Robust validation
- ✅ Type-safety with TypeScript
- ✅ Testability

### 4. RxJS Best Practices
- Using `async` pipe in templates
- Subscription management with `takeUntilDestroyed()`
- RxJS operators for data transformation

### 5. Mobile-First Design
- TailwindCSS with responsive breakpoints
- Flexible layouts with flexbox and grid
- Testing on different screen sizes

### 6. Performance
- **Lazy Loading** of routes (if needed)
- **OnPush Change Detection** for components
- **TrackBy** in `*ngFor` lists
- **Bundle optimization** with Angular CLI

---

## 🔒 Implemented Best Practices

### Code Quality
- ✅ TypeScript strict mode
- ✅ ESLint / Prettier configuration
- ✅ Angular naming conventions
- ✅ Single Responsibility Principle

### Security
- ✅ User data sanitization
- ✅ HTTPS in production
- ✅ CSRF protection (via backend)

### Accessibility
- ✅ Semantic labels
- ✅ Keyboard navigation
- ✅ ARIA attributes
- ✅ Color contrast

### User Experience
- ✅ Loading states
- ✅ Clear error messages
- ✅ Success feedback
- ✅ Intuitive navigation

---

## 🚀 Future Improvements (Nice to Have)

### Features
- [ ] **Edit existing expenses**
- [ ] **Delete expenses** with confirmation
- [ ] **Advanced filters** (date ranges, amounts)
- [ ] **Data export** (CSV, PDF)
- [ ] **Advanced charts** (trends, comparisons)
- [ ] **Dark/light theme**

### Technical
- [ ] **State Management** with NgRx or Akita
- [ ] **PWA** (Progressive Web App)
- [ ] **Offline mode** with Service Workers
- [ ] **Internationalization** (i18n)
- [ ] **E2E tests** with Cypress or Playwright
- [ ] **Performance monitoring** with Angular DevTools
- [ ] **Bundle size optimization**

---

## 📝 Development Notes

### Useful Commands

```cmd
# Generate a new component
ng generate component components/my-component

# Generate a new service
ng generate service services/my-service

# Analyze bundle size
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/frontend/stats.json

# Linter
ng lint

# Formatting
npx prettier --write "src/**/*.{ts,html,css}"
```

### Environment Variables
The development port can be configured:

```cmd
set PORT=4300
npm start
```



---

## 📄 License

This project is part of a technical assessment.

