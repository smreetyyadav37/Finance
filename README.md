# Finance Data Processing & Access Control Backend

A robust, strictly-typed backend service for a finance dashboard system. Built to demonstrate clean architecture, secure access control, database optimization, and test-driven reliability.

## 🚀 Tech Stack & Justification
- **Runtime Environment:** Node.js
- **Framework:** Express.js (Minimalist, allows for strict N-Tier architecture)
- **Language:** TypeScript (Ensures compile-time type safety for financial data)
- **Database:** PostgreSQL (Relational DB is mandatory for financial ACID compliance)
- **ORM:** Prisma (Type-safe database querying and schema management)
- **Validation:** Zod (Strict runtime schema validation)
- **Testing:** Jest & Supertest (Automated endpoint and integration testing)

## 🧠 Architectural & Design Decisions
1. **Database-Level Aggregations:** Instead of fetching all records into memory to calculate dashboard summaries (which scales poorly), the `/dashboard/summary` endpoint leverages Prisma's native `groupBy` and `_sum` SQL aggregations. 
2. **Soft Deletion:** Financial records are never hard-deleted. The `DELETE /transactions/:id` endpoint flips an `isDeleted` boolean flag to maintain audit trails.
3. **Role-Based Access Control (RBAC):** Middleware injects the user context via JWT. Viewers can read data, Analysts can view dashboard summaries, and only Admins can create or mutate records and manage users.
4. **Global Error Handling:** A centralized error middleware catches unhandled exceptions, Prisma constraint errors, and Zod validation errors, ensuring no stack traces leak to the client.
5. **Rate Limiting:** The authentication endpoints are protected against brute-force attacks using `express-rate-limit`.

## 🛠️ Zero-Friction Local Setup

### 1. Database (Docker)
Ensure Docker is running, then spin up the containerized PostgreSQL instance:
\`\`\`bash
docker-compose up -d
\`\`\`

### 2. Environment & Dependencies
Install Node dependencies:
\`\`\`bash
npm install
\`\`\`

### 3. Database Migration & Seeding
Push the schema to the database and run the seed script to create the initial Admin user:
\`\`\`bash
npx prisma db push
npx prisma generate
npx ts-node prisma/seed.ts
\`\`\`
*(The seed script creates an admin at `admin@finance.com` with password `admin123`)*

### 4. Start the Server
\`\`\`bash
npm run dev
\`\`\`
The server will start at `http://localhost:3000`.

### 5. Run the Test Suite
To verify the integrity of the API and authentication flows:
\`\`\`bash
npm run test
\`\`\`

## 📖 API Documentation & Testing

**Interactive Swagger UI:** Once the server is running, navigate to `http://localhost:3000/api-docs` to view and interact with the auto-generated Swagger documentation.

**Postman Collection:** A complete Postman Collection is included in the root directory: `Finance-API-Collection.json`. Import this directly into Postman to test all endpoints.

### Core Endpoints
| Method | Endpoint | Auth Required | Allowed Roles | Description |
|---|---|---|---|---|
| POST | `/api/auth/login` | No | All | Authenticates user, returns JWT |
| GET | `/api/transactions` | Yes | VIEWER, ANALYST, ADMIN | Paginated & filtered list (supports `?search=`) |
| POST | `/api/transactions` | Yes | ADMIN | Creates a new financial record |
| PUT | `/api/transactions/:id` | Yes | ADMIN | Updates a record |
| DELETE| `/api/transactions/:id` | Yes | ADMIN | Soft-deletes a record |
| GET | `/api/dashboard/summary` | Yes | ANALYST, ADMIN | Aggregated financial metrics |
| POST | `/api/users` | Yes | ADMIN | Provisions a new user account |
| GET | `/api/users` | Yes | ADMIN | Lists all system users |