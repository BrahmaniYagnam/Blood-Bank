# BDMSP Project - Complete Setup Summary

## 📋 Project Overview

This document provides a complete overview of the BDMSP (Big Data Management Service Platform) project setup with:
- **Backend**: Java Spring Boot REST API (Port 5000)
- **Frontend**: React Application (Port 5173)
- **Database**: H2 In-Memory Database / SQLite with Spring Data JPA
- **Communication**: JSON REST API with CORS enabled and Spring Security

## 🏗️ Complete Project Structure

```
BDMSP/
│
├── 📁 backend-springboot/               # Java Spring Boot Backend (Port 5000)
│   ├── 📁 src/
│   │   ├── 📁 main/
│   │   │   ├── 📁 java/com/bloodbank/app/
│   │   │   │   ├── 📄 BloodBankApplication.java       # Spring Boot main class
│   │   │   │   ├── 📁 controller/                    # REST controllers (User, Task, Auth, Comment)
│   │   │   │   ├── 📁 dto/                           # Data Transfer Objects (Requests/Responses)
│   │   │   │   ├── 📁 model/                         # JPA Entities (User, Task, Comment)
│   │   │   │   ├── 📁 repository/                    # Spring Data JPA repositories
│   │   │   │   ├── 📁 service/                       # Business logic services
│   │   │   │   ├── 📁 security/                      # JWT & Spring Security configurations
│   │   │   │   └── 📁 exception/                     # Global exception handlers
│   │   │   │
│   │   │   └── 📁 resources/
│   │   │       └── 📄 application.yml                # Spring Boot YAML configuration
│   │   │
│   │   └── 📁 test/                                 # Unit & Integration tests
│   │
│   ├── 📄 pom.xml                                   # Maven dependencies and build settings
│   └── 📄 README.md                                 # Backend documentation
│
├── 📁 frontend/                         # React Frontend (Port 5173)
│   ├── 📁 src/
│   │   ├── 📁 services/
│   │   │   ├── 📄 BloodApi.js                       # API calls to backend endpoints
│   │   │   ├── 📄 AuthApi.js                        # Auth endpoints
│   │   │   ├── 📄 WelfareApi.js                     # Welfare endpoints
│   │   │   ├── 📄 ChatApi.js                        # Chat endpoints
│   │   │   └── 📄 axiosInstance.js                  # Axios client configuration
│   │   ├── 📁 pages/                                # Page views
│   │   ├── 📁 components/                           # Shared UI components
│   │   ├── 📁 hooks/                                # Custom React hooks (useAdminData, useDashboardData, etc.)
│   │   ├── 📄 App.jsx                               # Main application component
│   │   └── 📄 main.jsx                              # Frontend entry point
│   │
│   ├── 📄 package.json                              # Node dependencies
│   ├── 📄 .env                                      # Frontend environment configuration
│   ├── 📄 vite.config.js                            # Vite configuration
│   └── 📄 index.html                                # HTML template
│
├── 📄 SETUP_COMPLETE.md                 # Detailed setup checklist and confirmation
├── 📄 FRONTEND_BACKEND_CONNECTION.md    # Frontend-backend connection architectural details
└── 📄 README.md                         # This file
```

## 🚀 Quick Start (3 Minutes)

### Terminal 1: Start Backend (Java Spring Boot)

```bash
cd backend-springboot
mvn spring-boot:run
```

Expected output: `Started BloodBankApplication in X.XXX seconds` on port `5000` with context path `/api`.

### Terminal 2: Start Frontend (React/Vite)

```bash
cd frontend
npm run dev
```

Expected output: `Local: http://localhost:5173/`

### Verify Connection

Open browser and visit: `http://localhost:5000/api/auth/health`

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "data": "Blood Bank Management System API"
}
```

## 🔧 Installation Requirements

### Backend Requirements

- Java JDK 17 or higher
- Apache Maven 3.6+
- H2 In-Memory Database (configured out-of-the-box)

### Frontend Requirements

- Node.js 16+
- npm or yarn

### Installation Steps

```bash
# Compile and package backend
cd backend-springboot
mvn clean install -DskipTests

# Install frontend dependencies
cd ../frontend
npm install
```

## 📡 API Architecture

```
Frontend Application (React/Vite)
            │
            │ HTTP Requests (JSON with JWT Auth Headers)
            ↓
Axios Service Layer (axiosInstance.js / BloodApi.js)
            │
            │ GET, POST, PUT, DELETE
            ↓
Spring Boot REST Controllers (UserController, AuthController, etc.)
            │
            │ DTO Mapping / Validation / Spring Security
            ↓
Service Layer (UserService, AuthService, etc.)
            │
            │ Business Logic
            ↓
Spring Data JPA / Hibernate
            │
            │ SQL Queries
            ↓
H2 Database (In-Memory)
```

## 📚 Core API Endpoints

### Auth Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and retrieve JWT token |
| GET | `/api/auth/validate/{token}` | Validate authentication token |
| GET | `/api/auth/health` | Public API health check |

### User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/{id}` | Get user by ID |
| GET | `/api/users/email/{email}` | Get user by email |
| GET | `/api/users` | Get all users (Admin only) |
| GET | `/api/users/paginated` | Get paginated users list |
| PUT | `/api/users/{id}` | Update user details |
| DELETE | `/api/users/{id}` | Delete user (Admin only) |

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks/user/{userId}` | Create a task for user |
| GET | `/api/tasks/{id}` | Get task by ID |
| GET | `/api/tasks/user/{userId}` | Get all tasks for user |
| GET | `/api/tasks` | Get paginated tasks list |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| PUT | `/api/tasks/{id}/complete` | Mark task as completed |

## ⚙️ Environment Configuration

### Backend Configuration (`backend-springboot/src/main/resources/application.yml`)

```yaml
server:
  port: 5000
  servlet:
    context-path: /api
spring:
  datasource:
    url: jdbc:h2:mem:bdmsp;DB_CLOSE_DELAY=-1
    driver-class-name: org.h2.Driver
```

### Frontend Configuration (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## 🔐 Security Features

✅ **Implemented:**
- Token-based Authentication with JSON Web Tokens (JWT)
- Password hashing with BCrypt (`BCryptPasswordEncoder`)
- Method-level role authorization (`@PreAuthorize("hasRole('DONOR')")`)
- Input validation via `jakarta.validation` constraints
- CORS configuration accepting origins on `/api/**`

---

**Version**: 1.0  
**Status**: Production Ready  
**Maintainer**: Java Development Team
