# Next.js Frontend Architecture

This document defines the **production-ready frontend architecture** for the Order Management System using **Next.js (App Router)**. It is designed for scalability, maintainability, and seamless future backend integration (MySQL + APIs).

---

## 1. Technology Stack (Frontend)

* Framework: Next.js (App Router)
* Language: TypeScript
* Styling: Tailwind CSS
* State Management:

  * UI / Local State: Zustand
  * Server State (API data): React Query (TanStack)
* Forms: React Hook Form + Zod
* Charts: Recharts / Chart.js

---

## 2. High-Level Folder Structure

```
app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx
│   └── layout.tsx
│
├── (dashboard)/
│   ├── layout.tsx
│   ├── page.tsx                # Dashboard home
│   │
│   ├── orders/
│   │   ├── page.tsx            # Orders list
│   │   ├── create/
│   │   │   └── page.tsx
│   │   └── [orderId]/
│   │       ├── page.tsx        # Order details
│   │       └── edit/
│   │           └── page.tsx
│   │
│   ├── couriers/
│   │   ├── page.tsx            # Courier accounts
│   │   └── create/
│   │       └── page.tsx
│   │
│   ├── tracking/
│   │   └── page.tsx
│   │
│   ├── reports/
│   │   ├── page.tsx
│   │   └── [courier]/
│   │       └── page.tsx
│   │
│   └── settings/
│       └── page.tsx
│
├── api/                         # Frontend API route stubs (optional)
│
├── layout.tsx
└── globals.css
```

---

## 3. Layout Strategy

### 3.1 Root Layout

* Global providers
* Theme, fonts
* React Query Provider
* Zustand hydration

### 3.2 Auth Layout

* Centered form
* No sidebar/header

### 3.3 Dashboard Layout

* Sidebar navigation
* Top header (user menu)
* Responsive collapse

---

## 4. Component Architecture

```
components/
├── ui/              # Generic reusable UI
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Modal.tsx
│   ├── Table.tsx
│   └── Badge.tsx
│
├── layout/
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── PageHeader.tsx
│
├── orders/
│   ├── OrderForm.tsx
│   ├── OrderTable.tsx
│   ├── ProductRow.tsx
│   ├── DispatchModal.tsx
│   └── OrderTimeline.tsx
│
├── couriers/
│   ├── CourierAccountForm.tsx
│   └── CourierSelector.tsx
│
├── reports/
│   ├── CourierSummaryCards.tsx
│   └── CourierCharts.tsx
```

---

## 5. State Management Strategy

### 5.1 Zustand (Client State)

Used for:

* Sidebar collapse
* Selected filters
* Temporary order draft

```
stores/
├── uiStore.ts
├── orderDraftStore.ts
```

---

### 5.2 React Query (Server State)

Used for:

* Orders
* Courier accounts
* Tracking status
* Reports

```
queries/
├── orders.ts
├── couriers.ts
├── tracking.ts
├── reports.ts
```

---

## 6. API Abstraction Layer

```
services/
├── http.ts          # Axios / Fetch wrapper
├── orders.service.ts
├── couriers.service.ts
├── tracking.service.ts
└── reports.service.ts
```

Benefits:

* Decouples UI from backend
* Easy courier API swapping
* Centralized error handling

---

## 7. Form Handling & Validation

* React Hook Form for performance
* Zod schemas per module

```
validators/
├── order.schema.ts
├── courier.schema.ts
```

---

## 8. Routing & Navigation Rules

* App Router + route groups
* Server Components for lists
* Client Components for forms/modals
* Loading & error boundaries per route

---

## 9. Performance & UX Optimizations

* Pagination & infinite scroll for orders
* Debounced search
* Skeleton loaders
* Optimistic UI updates (dispatch)

---

## 10. Scalability & SaaS Readiness

* Route groups support multi-tenancy
* Courier abstraction layer
* Role-based UI (future)
* Feature flag ready

---

## Output of This Phase

You now have:

* A complete Next.js App Router structure
* Clear component responsibilities
* State and API strategy
* Direct path to implementation

