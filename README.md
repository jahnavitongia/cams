# Corporate Asset Management System

A simple full-stack enterprise asset tracker for laptops, monitors, ID cards, and software licenses.

## What Is New

- Improved user-facing error handling across backend and frontend.
- Role-aware frontend routing for admin pages.
- Profile management page where users can update name, email, and password.
- New profile APIs: `GET /api/users/me` and `PUT /api/users/me`.
- Expanded sample asset data (15 additional records) in `database/sample-data.sql`.

## Tech Stack

- Backend: Java 17, Spring Boot, Spring Security, JWT, Spring Data JPA, MySQL, Maven
- Frontend: React, Axios, Tailwind CSS, React Router, Vite

## Project Structure

```text
backend/    Spring Boot REST API
frontend/   React application
database/   schema and sample data SQL
```

## Demo Users

The backend seeds these accounts on first startup:

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@cams.com | admin123 |
| Employee | employee@cams.com | employee123 |

## Backend Setup

1. Install Java 17, Maven, and MySQL.
2. Create the database:

```bash
mysql -u root -p < database/schema.sql
```

3. Load sample data (recommended):

```bash
mysql -u root -p < database/sample-data.sql
```

4. Configure environment variables or edit `backend/src/main/resources/application.properties`.

```bash
export DB_URL="jdbc:mysql://localhost:3306/cams_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
export DB_USERNAME="root"
export DB_PASSWORD="password"
export JWT_SECRET="replace-with-at-least-32-characters-secret"
export CORS_ALLOWED_ORIGINS="http://localhost:5173"
```

5. Start the API:

```bash
cd backend
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.

## Frontend Setup

1. Install Node.js 20+.
2. Ensure frontend API URL points to backend port 8080 (`frontend/.env`):

```text
VITE_API_BASE_URL=http://localhost:8080/api
```

3. Install dependencies and start the app:

```bash
cd frontend
npm install
npm run dev
```

Use `npm run dev` for Vite projects (not `npm start`).

The frontend runs at `http://localhost:5173`.

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Admin

- `GET /api/admin/dashboard`
- `GET /api/admin/assets?search=&status=&page=0&size=8`
- `GET /api/admin/assets/{id}`
- `POST /api/admin/assets`
- `PUT /api/admin/assets/{id}`
- `DELETE /api/admin/assets/{id}`
- `POST /api/admin/assets/{id}/assign`
- `GET /api/admin/assignments`
- `GET /api/admin/requests`
- `PATCH /api/admin/requests/{id}/status`
- `GET /api/admin/employees`

### Employee

- `GET /api/employee/assets`
- `POST /api/employee/assets/{id}/return`
- `POST /api/employee/requests`
- `GET /api/employee/requests`

### User Profile

- `GET /api/users/me`
- `PUT /api/users/me`

## Deployment

### Backend on Render or Railway

Set these environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRATION_MS`
- `CORS_ALLOWED_ORIGINS`
- `DDL_AUTO=update`

Build command:

```bash
mvn clean package
```

Start command:

```bash
java -jar target/corporate-asset-management-system-1.0.0.jar
```

### Frontend on Vercel

Set:

```text
VITE_API_BASE_URL=https://cams-api.example.com/api
```

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

## Notes

- JWT authentication protects all admin and employee APIs.
- Role-based authorization keeps admin screens and APIs separate from employee workflows.
- Frontend route guards enforce admin-only access to admin pages.
- Backend validation and exception handling now return clearer user-facing error messages.
- Hibernate can create/update tables automatically through `DDL_AUTO=update`.
