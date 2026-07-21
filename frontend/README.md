# 🩸 Blood & Donor Management System - Frontend

A modern, production-ready frontend for a Blood & Donor Management System built with React, Vite, and JWT authentication. **Now featuring real-time chat and comprehensive donor welfare system!**

## 🚀 Features

- ✅ **JWT-based Authentication** - Secure login/logout with token management
- ✅ **Role-based Access Control** - Different dashboards for Donor, Hospital, Blood Bank, and Admin
- ✅ **💬 Real-time Chat System** - Floating chat widget for messaging between users
- ✅ **💝 Donor Welfare Section** - Rewards, achievements, wellness tips, and support
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Real-time Updates** - Dynamic blood inventory and request management
- ✅ **Modern UI** - Clean, medical-themed interface with Tailwind CSS
- ✅ **Form Validation** - Client-side validation for all forms
- ✅ **Error Handling** - Comprehensive error handling with user-friendly messages

## 🆕 What's New

### 💬 Chat System
- Floating chat button (bottom-right)
- Real-time conversations
- Unread message badges
- User search
- Message history
- Auto-scroll to latest messages
- Clean WhatsApp-style interface

### 💝 Welfare Section
- **Rewards Program** - Points-based system
- **Benefits Catalog** - Redeemable rewards (health checkups, vouchers, gym memberships)
- **Achievements** - Unlockable badges and milestones
- **Wellness Tips** - Health and nutrition guidelines
- **Support Resources** - 24/7 helplines and emergency contacts
- **Health Metrics** - Track donation history and eligibility

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - Global state management

## 📁 Project Structure

```
src/
├── api/                    # API layer
│   ├── axiosInstance.js   # Axios configuration with interceptors
│   ├── authApi.js         # Authentication endpoints
│   ├── bloodApi.js        # Blood & donor endpoints
│   ├── chatApi.js         # 💬 Chat & messaging endpoints
│   └── welfareApi.js      # 💝 Welfare & benefits endpoints
├── auth/                   # Authentication
│   ├── AuthContext.jsx    # Authentication context provider
│   ├── ProtectedRoute.jsx # Route protection component
│   └── useAuth.js         # Custom auth hook
├── components/            # Reusable components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Navbar.jsx
│   └── ChatBox.jsx        # 💬 Floating chat widget
├── pages/                 # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── DonorDashboard.jsx
│   ├── BloodBankDashboard.jsx
│   ├── HospitalDashboard.jsx
│   ├── AdminDashboard.jsx
│   └── Welfare.jsx        # 💝 Donor welfare section
├── routes/               # Routing configuration
│   └── AppRoutes.jsx
├── utils/                # Utility functions
│   └── jwtUtils.js      # JWT token utilities
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running (see Backend Setup below)

### Step 1: Clone and Install

```bash
# Navigate to project directory
cd blood-donor-portal

# Install dependencies
npm install
```

### Step 2: Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

**Important:** Replace the URL with your actual backend API URL.

### Step 3: Run Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Step 4: Build for Production

```bash
npm run build
```

Build files will be generated in the `dist/` directory.

### Step 5: Preview Production Build

```bash
npm run preview
```

## 🔐 Authentication Flow

### 1. User Login

1. User enters email and password
2. Frontend sends credentials to `/api/auth/login`
3. Backend validates and returns JWT token + user data + role
4. Frontend stores token in localStorage
5. Token is automatically attached to all subsequent requests

### 2. Token Management

```javascript
// Token is stored securely in localStorage
localStorage.setItem('bdms_auth_token', token);

// Axios interceptor automatically adds token to requests
config.headers.Authorization = `Bearer ${token}`;

// Token expiration is checked before each request
if (isTokenExpired(token)) {
  // Redirect to login
}
```

### 3. Protected Routes

```jsx
<ProtectedRoute allowedRoles="donor">
  <DonorDashboard />
</ProtectedRoute>
```

## 🎭 User Roles

### 1. **Donor**
- View blood requests
- Schedule donations
- Track donation history
- Update profile

### 2. **Hospital**
- Create blood requests
- Track request status
- View blood availability
- Manage patient records

### 3. **Blood Bank**
- Manage blood inventory
- Process donations
- Fulfill hospital requests
- Generate reports

### 4. **Admin**
- Manage all users
- View system analytics
- Monitor all requests
- Generate system reports

## 📡 API Integration

### Base Configuration

All API calls use the centralized Axios instance:

```javascript
// api/axiosInstance.js
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 15000,
});
```

### Sample API Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

#### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile

#### Donor
- `GET /api/donor/requests` - Get blood requests
- `GET /api/donor/history` - Get donation history
- `POST /api/donor/appointment` - Schedule appointment

#### Blood Inventory
- `GET /api/blood/inventory` - Get blood inventory
- `POST /api/blood/request` - Create blood request
- `PATCH /api/blood/request/:id` - Update request status

#### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/requests` - Get all requests
- `GET /api/admin/analytics` - Get system analytics

### Error Handling

The Axios interceptor automatically handles errors:

```javascript
// 401 - Unauthorized (token expired)
// Automatically logs out and redirects to login

// 403 - Forbidden (insufficient permissions)
// Shows permission denied message

// 500+ - Server errors
// Shows generic error message
```

## 🎨 Styling

### Tailwind Configuration

Custom theme colors:

```javascript
colors: {
  primary: { /* red shades */ },
  medical: {
    teal: '#0d9488',
    blue: '#0284c7',
    green: '#059669',
  }
}
```

### Custom Components

All components are responsive and accessible:

- `Button` - Multiple variants (primary, secondary, danger, outline)
- `Input` - Form inputs with validation and error states
- `Card` - Content containers with consistent styling
- `Modal` - Accessible dialog component
- `Navbar` - Responsive navigation with mobile menu

## 🔒 Security Best Practices

1. **JWT Storage**: Tokens stored in localStorage (consider httpOnly cookies for production)
2. **Token Expiration**: Automatic token expiry checking
3. **Auto Logout**: Expired tokens trigger automatic logout
4. **Request Interceptors**: All requests include auth headers
5. **Role-based Access**: Routes protected by user roles
6. **Input Validation**: Client-side validation for all forms

## 🐛 Common Issues & Solutions

### Issue: API connection refused
**Solution:** Ensure backend server is running and VITE_API_URL is correct

### Issue: CORS errors
**Solution:** Configure CORS on backend to allow frontend origin

### Issue: Token not attached to requests
**Solution:** Check Axios interceptor configuration in axiosInstance.js

### Issue: Redirects not working after login
**Solution:** Verify role is correctly set in localStorage

## 📝 Development Workflow

1. **Start Backend**: Ensure backend API is running
2. **Start Frontend**: Run `npm run dev`
3. **Test Features**: Use different user roles to test features
4. **Check Console**: Monitor browser console for errors
5. **Test API Calls**: Use browser DevTools Network tab

## 🚢 Deployment

### Netlify / Vercel

```bash
npm run build
# Deploy dist/ folder
```

### Environment Variables

Don't forget to set `VITE_API_URL` in your deployment platform's environment variables.

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Axios](https://axios-http.com)

## 🤝 Contributing

This is a learning/demo project. Feel free to fork and customize for your needs.

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🆘 Support

For issues or questions:
1. Check the Common Issues section above
2. Review the API integration documentation
3. Ensure backend is properly configured
4. Check browser console for detailed errors

---

**Built with ❤️ for saving lives through blood donation**