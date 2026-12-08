# 📚 Library Management System

A full-stack Library Management System built as a monorepo with a **NestJS + Prisma + PostgreSQL** backend (`library-api/`) and a **React + Vite** frontend (`client/`). The platform streamlines book discovery, persistent reading lists, borrow request tracking with automated late-fee calculation, study space reservations with conflict detection, and librarian administrative workflows.

---

## 🌍 UN Sustainable Development Goal (SDG) Alignment

* **SDG 4 — Quality Education:** Expands equitable access to educational and reference materials by digitizing catalog search, automating book circulation, and managing shared study spaces for students and community patrons.

---

## ✨ Features

### Patron Features
* **Catalog Browsing & Live Search:** Responsive grid displaying books by genre, author, ISBN, and copy availability, paired with a debounced search bar (350ms), genre filtering, and A–Z sorting by title or author.
* **Book Detail View:** Dedicated `/books/:id` view displaying full bibliographic metadata.
* **Persistent Reading List:** Global state managed via React Context + `useReducer` and synced to `localStorage`, supporting add, remove, clear, and guest-to-account list merging upon login.
* **Authentication & Protected Routes:** JWT-based registration and login (`/auth/register`, `/auth/login`) with `bcrypt` password hashing and route guards redirecting unauthenticated users.
* **Borrow Request Submission:** Submit borrow requests directly from the reading list with default 14-day due dates.
* **Study Space Booking:** Reserve quiet pods, group rooms, or research labs by date and time slot with server-side overlap validation (`409 Conflict` prevention).

### Librarian (Admin) Features
* **Role-Based Access Control (RBAC):** Custom `@Roles(Role.LIBRARIAN)` decorator and `RolesGuard` protecting catalog mutations and administrative routes.
* **Catalog Management:** Create, update, and delete books and genres.
* **Borrow Request & Fine Management:** Approve, reject, or mark borrow requests as returned—automatically calculating overdue fines via a typed `calculateFine()` utility.
* **Space Bookings Overview:** View all patron study space reservations across the library.

---

## 🛠️ Tech Stack

* **Frontend (`client/`):** React, Vite, React Router (`react-router-dom`), Context API + `useReducer`, CSS3
* **Backend (`library-api/`):** NestJS, TypeScript, Passport JWT (`@nestjs/passport`, `@nestjs/jwt`), `bcrypt`, `class-validator`
* **Database & ORM:** PostgreSQL (hosted on Neon), Prisma ORM (`@prisma/client`)
* **Testing:** Jest (Unit & E2E tests)

---

## 📸 Application Screenshot

![Library Catalog Interface](docs/catalog-screenshot.png)

*(Tip: Add additional screenshots of your Book Detail, Reading List, Space Booking, and Admin Dashboard pages inside `docs/` and link them here.)*

---

## 📁 Project Structure

```text
library-management-system/
├── library-api/              # NestJS backend API
│   ├── prisma/
│   │   ├── schema.prisma     # PostgreSQL models & enums
│   │   ├── migrations/       # Database migration history
│   │   └── seed.ts           # Initial genres, books & spaces seed script
│   ├── src/
│   │   ├── auth/             # JWT strategy, guards, roles decorator & auth endpoints
│   │   ├── books/            # Catalog CRUD, filtering, search & pagination
│   │   ├── genres/           # Genre CRUD endpoints
│   │   ├── borrow-requests/  # Borrow workflow, fine-calculator.ts & unit tests
│   │   ├── bookings/         # Space reservations & conflict detection
│   │   └── prisma/           # Global PrismaService & PrismaModule
│   └── test/                 # End-to-end (e2e) test suite
├── client/                   # React (Vite) frontend
│   └── src/
│       ├── components/       # Navbar, BookCard, BookGrid, SearchBar, ProtectedRoute
│       ├── context/          # ReadingListContext (localStorage persistence)
│       └── pages/            # HomePage, BookDetail, LoginPage, RegisterPage, SpaceBookingPage, ReadingListPage, AdminDashboardPage
├── docs/                     # Screenshots & Postman collection
└── README.md
```
## 🚀 Local Setup Instructions

### Prerequisites
* **Node.js:** v18 or higher installed locally.
* **Package Manager:** `npm` (bundled with Node.js).
* **Database:** A PostgreSQL instance URL (local PostgreSQL or cloud-hosted via Neon).

### Repository & Backend Setup
* **Clone Repository:** Run `git clone https://github.com/Vict0r-StarLit-Reader/library-management-system.git` and navigate into `library-management-system/`.
* **Install Backend Dependencies:** Navigate to `library-api/` (`cd library-api`) and run `npm install`.
* **Environment Variables:** Create `library-api/.env` (matching `.env.example`) with `DATABASE_URL` pointing to PostgreSQL and `JWT_SECRET` set to your signing key.
* **Database Migrations & Seeding:** Run `npx prisma migrate dev` to apply schema migrations and `npx prisma db seed` to populate initial genres, books, and spaces.
* **Start API Server:** Run `npm run start:dev` to launch the NestJS server at `http://localhost:3000`.

### Frontend Setup
* **Install Frontend Dependencies:** Open a second terminal, navigate to `client/` (`cd client`), and run `npm install`.
* **Environment Variables:** Create `client/.env` (matching `.env.example`) and set `VITE_API_URL=http://localhost:3000`.
* **Start Client Server:** Run `npm run dev` to launch the Vite development server at `http://localhost:5173`.

---

## 🧪 Running Tests

### Unit & End-to-End Suites
* **Unit Tests:** Run `npm test` inside `library-api/` to execute service and helper specs (including `fine-calculator.spec.ts`).
* **End-to-End Tests:** Run `npm run test:e2e` inside `library-api/` to verify full HTTP request flows, authentication guards, and database operations.

* ## 📸 Application Screenshots

### Core Views
* **Library Catalog:**
  ![Library Catalog Interface](https://github.com/Vict0r-StarLit-Reader/library-management-system/blob/main/library-api/docs/Catalogue_Screen.png)

  ## 🌐 Live Application & API

### Deployment Links
* **Frontend Application (Vercel):** [https://your-vercel-app.vercel.app](https://client-henna-eight-71.vercel.app/)
* **Backend REST API (Render):** [https://your-library-api.onrender.com](https://library-management-system-api-wuuk.onrender.com
) 
