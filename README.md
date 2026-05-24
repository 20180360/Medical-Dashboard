# Medical Reports Dashboard

A modern Medical Reports Dashboard built with React, TypeScript, Tailwind CSS, React Hook Form, Zod validation, and i18next internationalization support.

---

# Features

* Authentication system
* Login page
* Forgot password page
* Change password page
* Reports dashboard
* Patient reports table
* Patient details modal
* Filters & search system
* Pagination
* Statistics cards
* Arabic / English translation support (i18next)
* RTL/LTR layout support
* Responsive design
* Reusable UI components
* Form validation with Zod


---

# Technologies Used

| Technology       | Description          |
| ---------------- | -------------------- |
| React            | Frontend library     |
| TypeScript       | Type safety          |
| Tailwind CSS     | Styling              |
| React Router DOM | Routing              |
| React Hook Form  | Form handling        |
| Zod              | Form validation      |
| i18next          | Internationalization |
| Axios            | API requests         |
| Lucide React     | Icons                |
| Vite             | Build tool           |

---

# Project Structure

```bash
src/
│
├── components/
│   ├── forms/
│   │   ├── LoginForm.tsx
│   │   ├── ForgotPasswordForm.tsx
│   │   └── ChangePasswordForm.tsx
│   │
│   ├── reports/
│   │   ├── ReportsFilters.tsx
│   │   ├── ReportsStats.tsx
│   │   ├── ReportsTable.tsx
│   │   ├── Pagination.tsx
│   │   ├── PatientModal.tsx
│   │   ├── SearchFilters.tsx
|   │   └──StatsCards.tsx      
│   │   └──UserModal.tsx
│   │
│   │
│   └── layout/
│          ├── Navbar.tsx
│          └── DashboardLayout.tsx 
│
├── locales/
│   ├── ar/
│   ├── en/
│   └── i18n.ts
│
├── pages/
|     ├── dashboard/
|     |    ├── Reports.tsx
│     |    
│     └── sections/
|           ├──ChangePassword.tsx
|           |──Login.tsx
│           └──ForgotPassword.tsx
├── routes/
|     ├── AppRoutes.tsx
│     ├── ProtectedRoute.tsx
|
├── types/
|     ├── user.ts
├── services/
|      ├── usersApi.ts
└── main.tsx
```

---

# Installation

## 1. Clone the repository

```bash
git clone https://github.com/20180360/Medical-Dashboard.git
```

## 2. Navigate to the project

```bash
cd medical-dashboard
```

## 3. Install dependencies

```bash
npm install
```

## 4. Run the development server

```bash
npm run dev
```

---

# Environment

The project runs on:

```bash
Node.js >= 18
```

---

# Authentication

The project currently uses:

* DummyJSON API for login
* LocalStorage for storing tokens


Example default credentials:

```txt
username: emilys
password: emilyspass
```

---

# Internationalization (i18n)

The project supports:

* English
* Arabic

Translation files are located inside:

```bash
src/locales/
```

Example:

```bash
src/locales/en/login.json
src/locales/ar/login.json
```

Language switching is handled using:

```ts
import { useTranslation } from "react-i18next";
```

RTL support is automatically enabled for Arabic.

---

# Forms & Validation

All forms use:

* React Hook Form
* Zod validation

Example:

```ts
const schema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});
```

---

# Dashboard Features

## Reports Filters

Users can filter reports by:

* Patient name
* Gender
* Mobile number
* Minimum age
* Maximum age

---

## Reports Table

The reports table includes:

* Patient information
* Email
* Phone number
* Gender
* Actions

Actions:

* View patient
* Download report

---

## Pagination

Pagination supports:

* Previous / Next navigation
* Dynamic page numbers
* Ellipsis for large page counts

---

## Statistics Cards

Dashboard statistics include:

* Total users
* Filtered users
* Current page

---

# Styling

The UI is built entirely with:

```bash
Tailwind CSS
```

Design features:

* Modern clean layout
* Soft shadows
* Rounded cards
* Responsive design
* Minimal UI
* Accessible forms

---

# Routing

Example routes:

```tsx
/login
/forgot-password
/change-password
/dashboard
```

---



# Scripts

```bash
npm run dev
npm run build
npm run preview
```

---

# Author

Developed using React + TypeScript + Tailwind CSS.

---
