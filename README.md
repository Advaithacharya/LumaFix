# LumaFix - Smart Campus IT Helpdesk System

LumaFix is a comprehensive IT helpdesk solution designed for campus environments. It enables instant issue reporting and resolution with user-friendly interfaces, real-time alerts, and automated notifications. The system supports three user roles: Admin, IT Staff, and Reporter (students, lecturers, and other staff).

## Features

- **Role-Based Access Control**: Secure login for Admin, IT Staff, and Reporters.
- **Instant Issue Reporting**: Reporters can submit IT issues with details, photos, and priority levels.
- **Automated Alerts**: Voice calls to IT Staff via Twilio for unresolved issues, repeating every 30 minutes.
- **Real-Time Updates**: Socket.io integration for live notifications.
- **Email Notifications**: Password resets and user credentials sent via email.
- **Dashboard Management**: Role-specific dashboards for viewing and managing reports.
- **Profile Management**: Users can update personal information and reset passwords.
- **Forgot Password**: Secure password recovery via email.

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose**
- **Twilio** for voice alerts
- **Nodemailer** for email services
- **Socket.io** for real-time communication
- **AWS S3** for file uploads
- **JWT** for authentication
- **Rate Limiting** and security middleware

### Frontend
- **React** with **Vite**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Query** for data fetching
- **React Router** for navigation

## Installation

### Prerequisites
- Node.js >= 18
- MongoDB (local or cloud instance)
- AWS S3 bucket (for file uploads)
- Twilio account (for voice calls)
- Email service (e.g., Gmail SMTP for Nodemailer)

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/lumafix
   JWT_SECRET=your_jwt_secret
   CORS_ORIGIN=http://localhost:5173
   TWILIO_ACCOUNT_SID=your_twilio_sid
   TWILIO_AUTH_TOKEN=your_twilio_token
   TWILIO_PHONE_NUMBER=your_twilio_number
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   AWS_ACCESS_KEY_ID=your_aws_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret
   AWS_REGION=your_aws_region
   S3_BUCKET_NAME=your_s3_bucket
   ```

4. Seed the database (optional):
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

## Usage

1. **Landing Page**: Visit the landing page and click "Login" or "Report an Issue".
2. **Login**: Enter credentials provided by the Admin or IT Staff.
3. **Admin Dashboard**: Manage IT Staff, view all reports, and update profile.
4. **IT Staff Dashboard**: View assigned reports, manage reporters, and update profile.
5. **Reporter Dashboard**: View personal reports, create new issues, and trigger alerts.

## API Documentation

The backend provides RESTful APIs for all operations. Key endpoints include:
- `/api/auth/login` - User login
- `/api/reports` - Report management
- `/api/users` - User management (Admin/IT only)
- `/api/notifications` - Notification handling

## Testing

Run tests for both backend and frontend:
```bash
# Backend
cd backend && npm test

# Frontend
cd frontend && npm test
```

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit changes.
4. Push to the branch.
5. Open a Pull Request.

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact the development team.
