# LumaFix User Manual

## Introduction

LumaFix is a smart campus IT helpdesk system designed to streamline issue reporting and resolution. This manual provides step-by-step instructions for using the system based on user roles: Admin, IT Staff, and Reporter.

## Getting Started

### Accessing the System
1. Visit the LumaFix landing page.
2. Click "Login" or "Report an Issue" to proceed to the login page.

### User Roles
- **Admin**: Manages IT Staff, views all reports, and oversees system settings.
- **IT Staff**: Handles assigned reports, manages reporters, and resolves issues.
- **Reporter**: Students, lecturers, or staff who report IT issues.

## Admin Guide

### Login as Admin
1. Enter your admin credentials on the login page.
2. Click "Sign In".

### Dashboard Overview
- View all reports, their statuses, and progress.
- Manage IT Staff: Register new IT Staff members.
- Access detailed report information.

### Managing IT Staff
1. From the dashboard, navigate to "Manage IT Staff".
2. Add new IT Staff by providing their details (name, email, phone).
3. IT Staff will receive login credentials via email.

### Viewing Reports
1. Click on any report to view details.
2. Update report status as needed.

### Profile Management
1. Go to "Profile" to set name, phone number, and reset password.
2. Use "Settings" for additional configurations.
3. Click "Logout" when done.

## IT Staff Guide

### Login as IT Staff
1. Use credentials provided by the Admin.
2. Click "Sign In".

### Dashboard Overview
- **Assigned Tickets**: View all reports assigned to you and their statuses.
- **Register Reporter**: Manage students and staff who can report issues.

### Managing Reporters
1. Navigate to "Register Reporter".
2. Add new reporters by providing their details.
3. Reporters will receive login credentials via email.

### Handling Reports
1. View assigned reports in the "Assigned Tickets" section.
2. Click on a report to view details.
3. Update status: Open → In Progress → Resolved → Closed.

### Profile Management
1. Go to "Profile" to set name, phone number, profile photo, and reset password.
2. Use "Settings" for configurations.
3. Click "Logout" when done.

## Reporter Guide

### Login as Reporter
1. Use credentials provided by IT Staff or Admin.
2. Click "Sign In".

### Dashboard Overview
- **My Reports**: View all your submitted reports.
- **IT Staff Details**: See contact information for all IT Staff.

### Submitting a New Report
1. Click "New Report".
2. Fill in details:
   - Building, Department, Room, PC Number
   - Description of the issue
   - Upload photos (optional)
   - Select priority: Low, Medium, High
   - Choose the IT Staff to assign
3. Click "Submit".

### Triggering Alerts
1. For unresolved reports, click "Call IT" to alert the assigned IT Staff.
2. This initiates a voice call to the IT Staff's phone number via Twilio.
3. Calls repeat every 30 minutes until the issue is resolved.

### Resolving Issues
1. When the issue is fixed, click the "Fixed" button on the report.
2. This stops the automated alerts.

### Viewing IT Staff Information
- On the right side of the dashboard, view IT Staff details including phone numbers.
- Manually call IT Staff if needed.

## Password Recovery

### Forgot Password
1. On the login page, click "Forgot Password".
2. Enter your registered email address.
3. Click "Get Reset Link".
4. Check your email for the reset link.
5. Follow the link to reset your password.

## Automated Features

### Voice Alerts
- When a report is submitted or "Call IT" is clicked, Twilio initiates a call to the IT Staff.
- Message: "You have a new IT report assigned. Please check your dashboard."
- For reminders: "Reminder: You have an unresolved IT report. Please check your dashboard."
- Calls repeat every 30 minutes until resolved.

### Email Notifications
- New users receive login credentials via email.
- Password reset links are sent via email.

## Troubleshooting

### Common Issues
- **Login Problems**: Ensure credentials are correct. Use "Forgot Password" if needed.
- **Report Not Submitting**: Check all required fields and internet connection.
- **Alerts Not Working**: Verify IT Staff phone numbers in profiles.

### Contact Support
If issues persist, contact your Admin or IT Staff for assistance.

## Conclusion

LumaFix simplifies IT issue management on campus. Follow this manual for efficient use of the system. Thank you for using LumaFix!
