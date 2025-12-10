# Maintenance Management System (MMS)

A comprehensive web application for managing maintenance operations including work orders, assets, preventive maintenance scheduling, and technician management.

## 🚀 Features

- **Dashboard** - Overview statistics, charts, and recent work orders
- **Work Orders** - Create, manage, and track corrective maintenance requests
- **Assets** - Equipment and machinery inventory management
- **Technicians** - Personnel management with availability tracking
- **Preventive Maintenance** - Schedule recurring maintenance with calendar view
- **Reports** - Export work orders, cost analysis, and downtime reports (CSV/PDF)

## 📋 Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- React Router (navigation)
- React Query (data fetching)
- Chart.js (charts)
- HeroIcons (icons)

### Backend
- NestJS (Node.js framework)
- Prisma (ORM)
- PostgreSQL (database)
- Swagger (API documentation)

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### 1. Clone and Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

```bash
cd backend

# Create .env file
cp .env.example .env

# Edit .env with your PostgreSQL connection string:
# DATABASE_URL="postgresql://user:password@localhost:5432/mms_db"

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# (Optional) Seed with sample data
npx prisma db seed
```

### 3. Start Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api
- **Swagger Docs**: http://localhost:3000/api/docs

## 📁 Project Structure

```
mms/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Route pages
│   │   ├── services/         # API services
│   │   ├── context/          # React contexts
│   │   └── types/            # TypeScript types
│   └── package.json
│
├── backend/                  # NestJS application
│   ├── src/
│   │   ├── modules/          # Feature modules
│   │   ├── prisma/           # Prisma service
│   │   └── common/           # Shared utilities
│   ├── prisma/
│   │   └── schema.prisma     # Database schema
│   └── package.json
│
└── README.md
```

## 🔐 Authentication (Currently Disabled)

Authentication is **temporarily disabled** for development purposes.

- All users are automatically authenticated as admin
- Login page exists but auto-redirects to dashboard
- Role structure is preserved in code

### Re-enable Authentication

#### Backend

1. Install JWT dependencies:
```bash
cd backend
npm install @nestjs/jwt @nestjs/passport passport passport-jwt
npm install -D @types/passport-jwt
```

2. Uncomment auth guards in `src/main.ts`:
```typescript
// Uncomment these lines:
const reflector = app.get(Reflector);
app.useGlobalGuards(new JwtAuthGuard(), new RolesGuard(reflector));
```

3. Uncomment validation logic in `src/common/guards/auth.guard.ts`

4. Create AuthService with JWT token generation

5. Add JWT configuration to environment:
```
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=7d
```

#### Frontend

1. Update `src/context/AuthContext.tsx`:
   - Remove default user
   - Implement actual login/logout with API calls
   - Store JWT token in localStorage

2. Update `src/pages/Login/index.tsx`:
   - Remove auto-redirect useEffect
   - Implement form submission
   - Handle authentication errors

3. Create ProtectedRoute component to wrap authenticated routes

## 🚢 Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build

# Deploy via Vercel CLI
npx vercel --prod

# Or connect GitHub repo to Vercel for auto-deploy
```

**Environment Variables (Vercel Dashboard):**
```
VITE_API_URL=https://your-backend-url.render.com/api
```

### Backend (Render)

1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm run start:prod`
4. Add environment variables:
   - `DATABASE_URL` - PostgreSQL connection string
   - `PORT` - 3000
   - `FRONTEND_URL` - Your Vercel frontend URL

### Database (Render PostgreSQL or Neon)

1. Create a PostgreSQL instance on Render or Neon
2. Copy the external connection URL
3. Add to backend environment as `DATABASE_URL`

### Firebase Hosting (Alternative Frontend)

```bash
cd frontend
npm run build

# Install Firebase CLI
npm install -g firebase-tools
firebase login
firebase init hosting

# Deploy
firebase deploy
```

## 📊 API Documentation

Full API documentation is available via Swagger at `/api/docs` when the backend is running.

### Main Endpoints

| Module | Endpoint | Description |
|--------|----------|-------------|
| Dashboard | `GET /api/dashboard/stats` | Get overview statistics |
| Work Orders | `GET /api/work-orders` | List with filtering |
| Work Orders | `POST /api/work-orders` | Create new |
| Work Orders | `PATCH /api/work-orders/:id/status` | Update status |
| Assets | `GET /api/assets` | List all assets |
| Assets | `POST /api/assets/:id/upload` | Upload attachment |
| Technicians | `GET /api/technicians` | List technicians |
| PM | `GET /api/preventive-maintenance/calendar` | Calendar view |
| PM | `POST /api/preventive-maintenance/generate` | Generate due WOs |
| Reports | `GET /api/reports/work-orders?format=csv` | Export CSV |

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test
npm run test:e2e

# Frontend tests
cd frontend
npm run test
```

## 📝 License

MIT License

## 👥 Support

For questions or issues, please open a GitHub issue.
