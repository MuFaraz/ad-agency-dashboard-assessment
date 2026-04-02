# AdGov Agency - Full Stack Developer Assessment

This repository contains the complete implementation for the Advertising Agency Full Stack Developer Assessment.

## Project Structure
- **/frontend**: Next.js 14+ (App Router), Tailwind CSS, Recharts, Framer Motion.
- **/backend**: NestJS (Node.js), PostgreSQL (TypeORM), JWT, Socket.io, Throttler.
- **/ai-service**: Standalone FastAPI (Python) microservice for AI generation (Docker-ready).
- **/section3**: Contains solved technical tasks (Debugging, SQL, Custom Hooks, Optimization).

## Section 1: Frontend Development
### Task 1.1 - Campaign Dashboard
- **Location**: `/frontend/src/app/page.tsx`
- **Features**: 
  - Responsive Sidebar & Navigation.
  - KPI Cards (Summed from JSON mock data).
  - Performance Trend Chart (Recharts).
  - Sortable/Filterable Campaign Table with Status Badges.
  - Dark Mode Toggle (Persists in localStorage).
  
### Task 1.2 - AI creative Brief Builder
- **Location**: `/frontend/src/app/brief/page.tsx`
- **Features**: 
  - 4-Step logical form.
  - Simulated AI generation with structured output.
  - PDF Export functionality (jsPDF + html2canvas).

## Section 2: Backend Development
### Task 2.1 - Campaign Management API
- **Location**: `/backend/src/campaigns`
- **Endpoints**:
  - `POST /auth/login` - JWT Authentication.
  - `GET /campaigns` - List with filter/sort/pagination.
  - `POST /campaigns` - Create (Validated).
  - `PUT /campaigns/:id` - Update.
  - `DELETE /campaigns/:id` - Soft Delete.
- **Spec**: `openapi.yaml` included in backend folder.

### Task 2.2 - AI Content Microservice
- **Location**: `/ai-service`
- **Tech Stack**: FastAPI (Python), Docker.
- **Features**: SSE Streaming support for high-throughput copy generation.

### Task 2.3 - Real-Time Notifications
- **Location**: `/backend/src/notifications`
- **Tech Stack**: Socket.io.
- **Features**: Threshold monitoring for CTR and Budget Spend.

## Section 3: Speed Tasks
Solutions provided in the `/section3` directory:
1. `Q1_debugged.js` - Express API debugging & SQL Injection fix.
2. `Q2_useDebounce.ts` - React custom hook.
3. `Q3_top_campaigns.sql` - PostgreSQL window function query.
4. `Q4_optimization_example.tsx` - React performance optimization (memo, useMemo, useCallback).
5. `Q5_scaffolded_route.js` - AI-scaffolded Prisma/Express route.

## Evaluator / Assessment Checklist 📊
To assist with the evaluation process, here is where you will find the implementations for the requested technical criteria:

| Requirement Area | Location / File Reference | Status |
| :--- | :--- | :--- |
| **1.1 Dashboard UI** | `/frontend/src/app/page.tsx` | ✅ Completed (Fully Responsive, Dark Mode) |
| **1.1 Mock Data usage** | `mockData` imported from `/data` in `page.tsx` | ✅ Completed |
| **1.2 AI Brief Builder** | `/frontend/src/app/brief/page.tsx` | ✅ Completed (jsPDF export implemented) |
| **2.1 Campaign API** | `/backend/src/campaigns` & `openapi.yaml` | ✅ Completed (JWT Auth, Input Validation) |
| **2.2 Rate Limiting** | `/backend/src/app.module.ts` (ThrottlerModule) | ✅ Completed (100 req/60s) |
| **2.2 AI Microservice** | `/ai-service/server.py` & `Dockerfile` | ✅ Completed (SSE Streaming implemented in `/generate/copy`) |
| **2.3 Real-Tim Alerts** | `/backend/src/notifications` | ✅ Completed (Socket.io + Alerts saved to Postgres `Notification` entity) |
| **Section 3 Tasks** | `/section3` | ✅ Completed (All 5 files commented and ready) |

## How to Run

### 1. Prerequisites
- Node.js v20+
- Python 3.11+ (for AI service)
- PostgreSQL
- Docker (optional for AI service)

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. Backend
```bash
cd backend
npm install
# Configure .env with your DB credentials
npm run start:dev
```

### 4. AI Microservice
```bash
cd ai-service
pip install -r requirements.txt # or use Docker
uvicorn server:app --port 8001
```
