# Admin Dashboard — MERN Admin Dashboard

A full-featured admin dashboard built with the **MERN stack** (MongoDB, Express, React, Node.js) featuring Role-Based Access Control (RBAC), audit logging, and a responsive dark/light theme.

---

## Architecture

```mermaid
%%{init: {"theme": "neutral", "themeVariables": {"primaryColor": "#3b82f6", "tertiaryColor": "#f3f4f6"}}}%%
graph TB
    subgraph Client["React Frontend (Vite + TS)"]
        UI[UI Components<br/>Tailwind v4]
        REDUX[Redux Store<br/>auth / users / content / analytics]
        ROUTER[React Router<br/>Protected Routes]
        AXIOS[Axios Instance<br/>JWT Interceptor]
    end

    subgraph Server["Node.js Backend (Express)"]
        MW[Middleware Layer]
        MW --> AUTH[JWT Auth]
        MW --> RBAC[RBAC Guard]
        MW --> AUDIT[Audit Logger]
        MW --> PAGINATE[Pagination]

        SVC[Service Layer<br/>Business Logic]
        CTRL[Controllers]
        ROUTES[API Routes]

        ROUTES --> CTRL
        CTRL --> SVC
        SVC --> MODELS[(Mongoose Models)]
    end

    subgraph DB["MongoDB Atlas"]
        USERS[Users]
        ROLES[Roles]
        CONTENT[Content]
        AUDIT_LOGS[Audit Logs]
    end

    subgraph Auth["Authentication"]
        JWT[JWT Tokens]
        BCRYPT[bcrypt Hashing]
    end

    Client -->|HTTP /api/*| Server
    MODELS --> DB
    AUTH --> JWT
    SVC --> BCRYPT

    classDef primary fill:#3b82f6,color:#fff
    classDef secondary fill:#10b981,color:#fff
    classDef accent fill:#8b5cf6,color:#fff
    class Client,Server primary
    class DB secondary
    class Auth,JWT,BCRYPT accent
```

---

## Features

### 🔐 Authentication & Authorization

- User registration and login with JWT tokens
- Password hashing via bcrypt
- Role-Based Access Control (RBAC) with granular permissions
- Protected routes on both client and server

### 📊 Dashboard & Analytics

- Overview stats (total users, active users, content counts)
- Responsive stat cards with icons
- Extensible analytics endpoints

### 👥 User Management

- Full CRUD for user accounts
- Assign roles and manage permissions
- Search, filter, and paginate users
- Activate/deactivate accounts

### 📝 Content Management

- Create, edit, and delete content/articles
- Draft/published workflow
- Tags and author attribution
- Search and status filtering

### 📋 Audit Logging

- Automatic tracking of all state-changing actions
- Records: who did what, to which resource, when, and from what IP
- Actions tracked: CREATE, UPDATE, DELETE, LOGIN

### 🎨 UI/UX

- Pure Tailwind v4 styling (no external component library)
- System-aware light/dark theme with manual toggle
- Fully responsive — works on desktop, tablet, and mobile
- Loading states, empty states, error handling
- Confirmation modals for destructive actions

---

## Tech Stack

| Layer        | Technology                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------- |
| **Frontend** | React 19, TypeScript, Vite, Redux Toolkit, React Router 7, Tailwind v4, Recharts, Lucide Icons |
| **Backend**  | Node.js, Express, Mongoose, JWT, bcrypt, Morgan                                                |
| **Database** | MongoDB Atlas                                                                                  |
| **Testing**  | Vitest (client), Jest + Supertest + MongoMemoryServer (server)                                 |

---

## Project Structure

```
admin-dashboard/
├── client/                              # React frontend
│   └── src/
│       ├── components/
│       │   ├── ui/                      # Reusable: Button, Input, Card, Table, Modal, Badge, Pagination
│       │   └── layout/                  # Sidebar, Header, MainLayout, ProtectedRoute
│       ├── features/
│       │   ├── auth/                    # LoginPage, RegisterPage
│       │   ├── users/                   # UserList, UserForm
│       │   ├── content/                 # ContentList, ContentForm
│       │   └── analytics/               # DashboardPage
│       ├── hooks/                       # useAuth, useTheme
│       ├── lib/                         # Axios instance, utils
│       ├── redux/                       # Store, slices (auth, users, content, analytics)
│       ├── routes/                      # AppRoutes with permission guards
│       ├── types/                       # TypeScript interfaces
│       └── __tests__/                   # Vitest tests
├── server/                              # Node.js backend
│   └── src/
│       ├── config/                      # env.js, db.js
│       ├── middleware/                  # auth, rbac, auditLogger, paginate
│       ├── models/                      # User, Role, AuditLog, Content
│       ├── routes/                      # auth, users, content, analytics
│       ├── controllers/                 # Request handlers
│       ├── services/                    # Business logic
│       ├── seeds/                       # Database seeder
│       └── __tests__/                   # Jest tests
├── package.json                         # Root scripts (dev, test, seed)
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- npm

### 1. Clone and install

```bash
git clone https://github.com/I-Maged/mern-admin-dashboard
cd mern-admin-dashboard

npm install
npm install --prefix client
npm install --prefix server
```

### 2. Configure environment

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=<YOUR_MONGODB_URI>
JWT_SECRET=<your-secret-key>
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

> **DNS note:** If you encounter `querySrv ETIMEOUT` on Windows, the server auto-configures Cloudflare/Google DNS. If issues persist, use the [Direct Connection format](https://www.mongodb.com/docs/manual/reference/connection-string/#dns-seed-list-connection-format) instead of SRV.

### 3. Seed the database

```bash
npm run seed
```

This creates three roles:

| Role   | Permissions                                                        |
| ------ | ------------------------------------------------------------------ |
| Admin  | `manage_users`, `manage_content`, `manage_roles`, `view_analytics` |
| Editor | `manage_content`                                                   |
| Viewer | _(read-only)_                                                      |

And an admin user: **admin@admindashboard.com** / **admin123**

### 4. Start development

```bash
npm run dev
```

- Client: http://localhost:3000
- Server: http://localhost:5000

The Vite dev server proxies `/api/*` requests to the Express backend.

---

## API Reference

### Authentication

| Method | Endpoint             | Description       | Auth Required |
| ------ | -------------------- | ----------------- | ------------- |
| POST   | `/api/auth/register` | Register new user | No            |
| POST   | `/api/auth/login`    | Login             | No            |
| GET    | `/api/auth/me`       | Get current user  | Yes           |

### Users _(requires `manage_users`)_

| Method | Endpoint         | Description            |
| ------ | ---------------- | ---------------------- |
| GET    | `/api/users`     | List users (paginated) |
| GET    | `/api/users/:id` | Get user by ID         |
| POST   | `/api/users`     | Create user            |
| PUT    | `/api/users/:id` | Update user            |
| DELETE | `/api/users/:id` | Delete user            |

**Query parameters for list endpoints:**

| Param    | Type   | Description                            |
| -------- | ------ | -------------------------------------- |
| `page`   | number | Page number (default: 1)               |
| `limit`  | number | Items per page (default: 20, max: 100) |
| `search` | string | Search by name/email                   |
| `sort`   | string | Sort field (default: `-createdAt`)     |
| `role`   | string | Filter by role name                    |

### Content _(requires `manage_content`)_

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| GET    | `/api/content`     | List content (paginated) |
| GET    | `/api/content/:id` | Get content by ID        |
| POST   | `/api/content`     | Create content           |
| PUT    | `/api/content/:id` | Update content           |
| DELETE | `/api/content/:id` | Delete content           |

### Analytics _(requires authentication)_

| Method | Endpoint                  | Description          |
| ------ | ------------------------- | -------------------- |
| GET    | `/api/analytics/overview` | Dashboard statistics |

---

## Testing

```bash
# Run all tests
npm test

# Run client tests only
npm run test:client

# Run server tests only
npm run test:server
```

**Client** — Vitest + React Testing Library (jsdom environment)
**Server** — Jest + Supertest with MongoMemoryServer (isolated in-memory database)

---

## Scripts

| Command              | Description                               |
| -------------------- | ----------------------------------------- |
| `npm run dev`        | Start both client and server in dev mode  |
| `npm run build`      | Build client for production               |
| `npm test`           | Run all tests                             |
| `npm run seed`       | Seed roles and admin user to the database |
| `npm run dev:client` | Start Vite dev server only                |
| `npm run dev:server` | Start Express + nodemon only              |

---

## License

MIT
