# LumaFix - User and Development Manual

## Overview

LumaFix is a facility maintenance reporting system that connects reporters (students, faculty, staff) with IT personnel for efficient issue resolution in educational institutions.

## Quick Setup

### Prerequisites
- Node.js 18+
- MongoDB 6+
- npm or yarn

### Installation
```bash
git clone <repository-url>
cd lumafix

# Backend setup
cd backend
npm install
npm run seed

# Frontend setup
cd ../frontend
npm install
```

### Environment Variables
Create `.env` files in both backend and frontend directories.

**Backend .env:**
```
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://localhost:27017/lumafix
JWT_SECRET=your-secret-key-here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Frontend .env:**
```
VITE_API_URL=http://localhost:4000
```

### Running the Application
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

Access at: http://localhost:5173

## User Roles and Credentials

### Admin
- **Email:** admin@example.com
- **Password:** AdminPass123
- **Capabilities:** Full system access, user management, system statistics

### IT Personnel (Sample)
- **Email:** it1@example.com
- **Password:** ITPass123
- **Capabilities:** Manage assigned reports, register/delete reporters, update report status

### Reporter (Sample)
- **Email:** reporter@example.com
- **Password:** ReporterPass123
- **Capabilities:** Create reports, view own reports, access IT contact directory

## User Workflows

### Reporter Workflow
1. **Login** with reporter credentials
2. **Create Report:**
   - Fill building, department, room, description
   - Select priority (Low/Medium/High)
   - Assign to IT personnel from dropdown
   - Upload photo (optional)
   - Submit report
3. **View Reports:** See all submitted reports with status
4. **IT Contact Directory:** Access IT personnel contact information

### IT Personnel Workflow
1. **Login** with IT credentials
2. **View Dashboard:**
   - See assigned reports
   - Register new reporters
   - Manage existing reporters (delete)
3. **Update Report Status:**
   - Change status: open → in_progress → resolved → closed
   - Status changes are logged in history
4. **Real-time Notifications:** Receive instant updates for new assignments

### Admin Workflow
1. **Login** with admin credentials
2. **System Overview:**
   - View statistics (total users, reports, etc.)
   - See all reports across the system
   - Manage users (view only - cannot reassign reports)
3. **User Management:** View all system users

## API Endpoints

### Authentication
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password

### Reports
- `GET /reports` - Get user's reports
- `POST /reports` - Create new report
- `GET /reports/:id` - Get report details
- `PATCH /reports/:id/status` - Update report status (IT only)
- `GET /reports/it-personnel` - Get IT personnel list (for assignment)

### Admin
- `GET /admin/stats` - System statistics
- `GET /admin/reports` - All reports
- `GET /admin/users` - All users

### IT
- `GET /it/reports` - Assigned reports
- `PATCH /it/reports/:id/status` - Update report status
- `GET /it/reporters` - List reporters
- `DELETE /it/reporters/:id` - Delete reporter
- `POST /it/ai/register-reporters` - Bulk register reporters

### Settings
- `GET /settings` - Get user settings
- `PUT /settings` - Update settings

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  profession: String,
  zone: String,
  role: String (admin/it/reporter),
  passwordHash: String,
  active: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Report Model
```javascript
{
  reporterId: ObjectId,
  itAssignedId: ObjectId,
  building: String,
  department: String,
  room: String,
  description: String,
  priority: String,
  status: String (open/in_progress/resolved/closed),
  photoUrl: String,
  history: [{
    action: String,
    text: String,
    byUserId: ObjectId,
    timestamp: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Development Notes

### Tech Stack
- **Backend:** Node.js, Express, MongoDB, Socket.io
- **Frontend:** React, Vite, Tailwind CSS
- **Authentication:** JWT
- **Real-time:** Socket.io
- **File Upload:** Multer

### Key Features Implemented
- Role-based authentication and authorization
- Real-time updates with Socket.io
- File upload for report photos
- Email notifications for new user credentials
- Responsive design with glassmorphism theme
- Comprehensive API with proper error handling

### Security Features
- Password hashing with bcrypt
- JWT authentication with expiration
- Role-based middleware protection
- Input validation and sanitization
- CORS configuration

### Testing
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### Building for Production
```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

## Troubleshooting

### Common Issues

**Database Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env

**Socket.io Not Working:**
- Check CORS settings
- Verify Socket.io server configuration

**File Upload Issues:**
- Check uploads directory permissions
- Verify Multer configuration

**Email Not Sending:**
- Verify SMTP credentials in .env
- Check Gmail app password if using Gmail

### Error Codes
- 400: Bad Request (validation error)
- 401: Unauthorized (invalid credentials)
- 403: Forbidden (insufficient permissions)
- 404: Not Found (resource doesn't exist)
- 500: Internal Server Error (server issue)

## Future Enhancements

- Mobile app (React Native)
- Advanced analytics dashboard
- AI-powered issue categorization
- Multi-tenant support
- Offline mode (PWA)
- Integration with existing systems

## Support

For technical support or questions, please refer to the codebase or create an issue in the repository.
