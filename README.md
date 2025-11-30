# LumaFix

A full-stack web application for managing IT support reports. Reporters can submit detailed reports with images, assign them to IT personnel, and track progress. IT staff can view, update, and resolve reports with real-time notifications.

## Features

- **User Roles**: Reporter and IT personnel with role-based access
- **Report Submission**: Submit reports with images, location details, and priority levels
- **Image Uploads**: Support for up to 5 images per report
- **Real-time Notifications**: Socket.io-powered live updates
- **Twilio Integration**: Automated calls to IT personnel for new assignments
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Authentication**: JWT-based secure login
- **Dashboard**: Separate dashboards for reporters and IT staff

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- Socket.io Client

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Multer (file uploads)
- Socket.io
- JWT Authentication
- Twilio (voice calls)
- AWS S3 (optional for production file storage)

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Advaithacharya/LumaFix.git
   cd LumaFix
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in the backend directory:
   ```
   NODE_ENV=development
   PORT=4000
   DB_URL=mongodb://localhost:27017/lumafix
   JWT_SECRET=your_jwt_secret_here
   CORS_ORIGIN=http://localhost:5173
   TWILIO_ACCOUNT_SID=your_twilio_sid
   TWILIO_AUTH_TOKEN=your_twilio_token
   TWILIO_PHONE_NUMBER=your_twilio_number
   ENABLE_S3=false
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

   Create a `.env` file in the frontend directory:
   ```
   VITE_API_BASE=http://localhost:4000
   VITE_WS_BASE=ws://localhost:4000
   ```

4. **Database Setup**
   - Start MongoDB locally or use MongoDB Atlas
   - Update `DB_URL` in backend `.env` accordingly

5. **Seed Data (Optional)**
   ```bash
   cd backend
   npm run seed
   ```

## Usage

1. **Start the Backend**
   ```bash
   cd backend
   npm start
   ```

2. **Start the Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the Application**
   - Open http://localhost:5173 in your browser
   - Register/Login as a reporter or IT personnel
   - Submit reports with images
   - View and manage reports

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Reports
- `GET /api/reports` - Get all reports (role-based)
- `POST /api/reports` - Create new report with images
- `GET /api/reports/:id` - Get report details
- `POST /api/reports/:id/resolve` - Resolve report
- `POST /api/reports/:id/call-it` - Call IT personnel

### Admin
- `GET /api/admin/users` - Manage users
- `GET /api/admin/reports` - All reports

## Deployment

### Render Deployment

1. **Backend Web Service**
   - Service Type: Web Service
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: Set all required vars (DB_URL, JWT_SECRET, etc.)

2. **Frontend Static Site**
   - Service Type: Static Site
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Environment Variables:
     - `VITE_API_BASE`: Your backend URL (e.g., `https://your-backend.onrender.com`)

3. **Database**
   - Use Render's MongoDB or MongoDB Atlas
   - Update `DB_URL` in backend environment variables

### Production Considerations

- **File Storage**: Enable S3 for persistent image storage
- **Environment Variables**: Set `NODE_ENV=production`
- **CORS**: Update `CORS_ORIGIN` to your frontend domain
- **HTTPS**: Ensure all communications are secure

## Project Structure

```
lumafix/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── scripts/
│   ├── uploads/          # Local file storage
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── lib/
│   │   └── styles.css
│   ├── public/
│   ├── index.html
│   └── package.json
├── uploads/              # Alternative upload directory
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@lumafix.com or create an issue in this repository.

## Acknowledgments

- Built with React and Express
- UI inspired by modern design principles
- Real-time features powered by Socket.io
