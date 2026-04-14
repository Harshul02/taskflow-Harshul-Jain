# TaskFlow — Backend (Node.js)

## 1. Overview

TaskFlow is a minimal task management backend system that supports:

* User authentication using JWT
* Project creation and management
* Task creation, assignment, and tracking
* Filtering and pagination on list endpoints
* Project-level task statistics

This project is designed as a production-style backend with clean architecture, proper error handling, and Dockerized setup.

---

## 2. Tech Stack

* **Node.js + Express**
* **PostgreSQL**
* **Knex.js** (query builder + migrations)
* **JWT** for authentication
* **bcrypt** for password hashing
* **Docker & Docker Compose**
* **Pino** for structured logging

---

## 3. Architecture Decisions

### Structure

* **Routes → Controllers → Database**
* Keeps responsibilities clear and code maintainable

### Database

* Used **Knex instead of ORM**

  * More control over SQL
  * Simpler for this scope
* Used **UUIDs**

  * Better for distributed systems
  * Avoids predictable IDs

### Authentication

* Stateless **JWT-based auth**
* Token includes:

  * `user_id`
  * `email`
* Expiry: **24 hours**

### Error Handling

* Centralized error middleware
* Consistent response format

---

## 4. Running Locally

### Prerequisites

* Docker installed

### Steps

```bash
git clone https://github.com/Harshul02/taskflow-Harshul-Jain.git
cd taskflow-Harshul-Jain

cp .env.example .env

docker compose up --build
```

### App runs at:

```
http://localhost:5000
```

---

## 5. Database Migrations & Seed

Migrations and seed data run automatically when the container starts.

Manual commands (optional):

```bash
npm run migrate
npm run seed
```

---

## 6. Test Credentials

```
Email:    test@example.com
Password: password123
```

---

## 7. API Reference

### Auth

**POST /auth/register**

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "password123"
}
```

**POST /auth/login**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Projects

**GET /projects?page=1&limit=10**

* Returns all projects owned by user or assigned via tasks

**POST /projects**

```json
{
  "name": "Project Name",
  "description": "Optional"
}
```

**GET /projects/:id**

* Returns project details + tasks

**PATCH /projects/:id**

* Owner only

**DELETE /projects/:id**

* Owner only

---

### Tasks

**GET /projects/:id/tasks?status=todo&assignee=<user_id>&page=1&limit=10**

**POST /projects/:id/tasks**

```json
{
  "title": "Task title",
  "description": "Optional",
  "priority": "high",
  "assignee_id": "<uuid>",
  "due_date": "2026-04-15"
}
```

**PATCH /tasks/:id**

```json
{
  "status": "done",
  "priority": "low"
}
```

**DELETE /tasks/:id**

---

### Stats (Bonus)

**GET /projects/:id/stats**

Returns:

* Task count grouped by status
* Task count grouped by assignee

---

## 8. Pagination

Supported on:

* `GET /projects`
* `GET /projects/:id/tasks`

Query params:

```
?page=1&limit=10
```

Response format:

```json
{
  "data": [...],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "total_pages": 10
  }
}
```

---

## 9. Error Handling

| Status | Meaning                         |
| ------ | ------------------------------- |
| 400    | Validation error                |
| 401    | Unauthorized (no/invalid token) |
| 403    | Forbidden (no permission)       |
| 404    | Resource not found              |

Example:

```json
{
  "error": "validation failed",
  "fields": {
    "email": "is required"
  }
}
```

---

## 10. Docker Setup

The application is fully containerized.

### Services:

* PostgreSQL
* Backend API

Run everything with:

```bash
docker compose up --build
```

---

## 11. What I'd Do With More Time

* Add **integration tests** (Jest + Supertest)
* Implement **cursor-based pagination**
* Add **Redis caching**
* Introduce **RBAC (role-based access control)**
* Add **Swagger/OpenAPI documentation**
* Implement **rate limiting & request validation (Joi/Zod)**

---
