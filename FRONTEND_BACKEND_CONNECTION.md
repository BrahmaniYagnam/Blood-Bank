# Frontend-Backend Connection Guide

## 🎯 Overview

This document explains how the React Frontend and the Java Spring Boot Backend communicate with each other through a JSON REST API secured by JWT tokens.

## 📊 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (Port 5173)                     │
│                       React Application                      │
│                                                               │
│   ┌──────────────────────────────────────────────────────┐   │
│   │         API Services (src/services/*.js)             │   │
│   │   - axiosInstance (Automatic JWT Headers)            │   │
│   │   - BloodApi, AuthApi, WelfareApi, ChatApi           │   │
│   │   - HTTP Requests with JSON payloads                 │   │
│   └──────────────────────────────────────────────────────┘   │
│                            │                                   │
│                    HTTP GET/POST/PUT/DELETE                   │
│                    JSON Request/Response                      │
│                            │                                   │
└────────────────────────────┼─────────────────────────────────┘
                             │
                    CORS Enabled Bridge
                             │
┌────────────────────────────┼─────────────────────────────────┐
│                 BACKEND (Port 5000 /api)                     │
│                  Java Spring Boot Backend                    │
│                                                               │
│   ┌──────────────────────────────────────────────────────┐   │
│   │        REST Controllers (com.bloodbank.app)          │   │
│   │   - AuthController.java (/api/auth)                  │   │
│   │   - UserController.java (/api/users)                 │   │
│   │   - TaskController.java (/api/tasks)                 │   │
│   │   - Request validation & JWT filters                 │   │
│   └──────────────────────────────────────────────────────┘   │
│                            │                                   │
│   ┌──────────────────────────────────────────────────────┐   │
│   │         Business Logic & Service Layer               │   │
│   │   - UserService, TaskService, AuthService            │   │
│   │   - Entities (User.java, Task.java, Comment.java)    │   │
│   └──────────────────────────────────────────────────────┘   │
│                            │                                   │
│   ┌──────────────────────────────────────────────────────┐   │
│   │             Spring Data JPA Repository               │   │
│   │   - UserRepository, TaskRepository, etc.             │   │
│   │   - Auto-generated schema & memory database          │   │
│   └──────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Step 1: Start the Backend (Spring Boot)

```bash
cd backend-springboot
mvn spring-boot:run
```

Expected output:
```
Started BloodBankApplication in X.XXX seconds
```
The server will run on port `5000` with the base context path `/api`.

### Step 2: Start the Frontend

```bash
cd frontend
npm run dev
```

Expected output:
```
Local:   http://localhost:5173/
```

### Step 3: Verify Connection

In the browser console or frontend code, verify communication by performing a health check:
```javascript
import axiosInstance from '@/services/axiosInstance'

const health = await axiosInstance.get('/auth/health')
console.log(health.data)
```

Expected JSON response:
```json
{
  "success": true,
  "message": "Server is running",
  "data": "Blood Bank Management System API"
}
```

## 📡 API Request/Response Examples

### Example 1: User Login

**Frontend Code:**
```javascript
import { loginUser } from '@/services/AuthApi'

const response = await loginUser({
  email: 'donor@example.com',
  password: 'password123'
})

console.log(response.data.accessToken) // Store token in localStorage
```

**HTTP Request:**
```http
POST /api/auth/login HTTP/1.1
Host: localhost:5000
Content-Type: application/json

{
  "email": "donor@example.com",
  "password": "password123"
}
```

**Backend Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9.ey...",
    "tokenType": "Bearer",
    "role": "ROLE_DONOR",
    "userId": 1,
    "email": "donor@example.com"
  }
}
```

### Example 2: Create a Task for a User

**Frontend Code (Axios automatically attaches Bearer JWT token):**
```javascript
import axiosInstance from '@/services/axiosInstance'

const newTask = await axiosInstance.post('/tasks/user/1', {
  title: 'Donate Blood',
  description: 'Apppointment at Central Blood Bank',
  status: 'pending',
  priority: 'high'
})
```

**HTTP Request:**
```http
POST /api/tasks/user/1 HTTP/1.1
Host: localhost:5000
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.ey...

{
  "title": "Donate Blood",
  "description": "Apppointment at Central Blood Bank",
  "status": "pending",
  "priority": "high"
}
```

**Backend Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 5,
    "title": "Donate Blood",
    "description": "Apppointment at Central Blood Bank",
    "status": "pending",
    "priority": "high",
    "userId": 1,
    "createdAt": "2026-07-21T13:00:00",
    "updatedAt": "2026-07-21T13:00:00"
  }
}
```

## 🛠️ Debugging API Calls

### Browser Developer Tools

1. Open DevTools (F12)
2. Go to the **Network** tab
3. Perform an action (e.g., login or update dashboard)
4. Click on the request to inspect:
   - Request headers (look for `Authorization: Bearer <token>`)
   - Response status (200 OK, 201 Created, 401 Unauthorized, 403 Forbidden)
   - Response payload structure

### Using curl for Testing

```bash
# Get health check
curl http://localhost:5000/api/auth/health

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@test.com","password":"pass","role":"ROLE_DONOR"}'
```

## ⚠️ Common Issues & Solutions

### Issue 1: CORS Error
```
Access to XMLHttpRequest at 'http://localhost:5000/api/...' 
has been blocked by CORS policy
```

**Solution:**
- Ensure Spring Boot application runs on port 5000.
- Check `@CrossOrigin` annotation at the top of Spring controllers.
- Check `SecurityConfig.java` to make sure CORS configuration is allowed.

### Issue 2: 401 Unauthorized
- **Solution**: Make sure the JWT token is attached in the headers as `Authorization: Bearer <token>`. Verify `localStorage` has the active token and that it is not expired.

### Issue 3: 403 Forbidden
- **Solution**: The user does not have the required role to access the endpoint. Check controller annotations like `@PreAuthorize("hasRole('BLOOD_BANK')")` and ensure your account has the correct role.
