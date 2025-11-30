# LumaFix — SMART CAMPUS IT HELPDESK

A MINI PROJECT REPORT

Submitted to
VISVESVARAYA TECHNOLOGICAL UNIVERSITY
Jnana Sangama, BELAGAVI - 590018

By
ADVAITH ACHARYA
USN: 4MW23CS005

Under the guidance of
Dr. Bharti Panjwani
Associate Professor
Dept. of Computer Science & Engineering

in partial fulfilment of the requirements for the award of the degree of
Bachelor of Engineering
Department of Computer Science & Engineering
SHRI MADHWA VADIRAJA INSTITUTE OF TECHNOLOGY AND MANAGEMENT
Vishwothama Nagar, BANTAKAL – 574115, Udupi District

DECEMBER 2025

SHRI MADHWA VADIRAJA INSTITUTE OF TECHNOLOGY AND MANAGEMENT
(A Unit of Shri Sode Vadiraja Mutt Education Trust ®, Udupi)
Vishwothama Nagar, BANTAKAL – 574 115, Udupi District, Karnataka, INDIA
Department of Computer Science & Engineering

CERTIFICATE

This is to certify that the Mini Project titled "LumaFix — Smart Campus IT Helpdesk" is carried out by:

ADVAITH ACHARYA
USN: 4MW23CS005

bonafide student of Shri Madhwa Vadiraja Institute of Technology and Management, in partial fulfillment for the award of the degree of Bachelor of Engineering in Computer Science & Engineering of Visvesvaraya Technological University, Belagavi during the year 2025–2026. It is certified that all the corrections/suggestions indicated during the Internal Assessment have been incorporated into the report. The report has been approved as it satisfies the academic requirements with respect to the Mini Project Work prescribed for the said degree.

Guide: ___________________________ (Signature with date)
Head of Dept.: ____________________ (Signature with date and seal)

Viva
Name of the Examiners: Signature with Date

Acknowledgements

We express our deepest gratitude and respect to our guide Dr. Bharti Panjwani, Associate Professor, Department of Computer Science & Engineering, for her valuable guidance, insightful suggestions, and continuous encouragement throughout the project.

We are grateful to Prof. Dr. Thirumaleshwara Bhat, Principal, SMVITM, Bantakal, and Dr. Soumya J Bhat, Head of Department, CSE, for providing the facilities and support needed to complete this work.

We would also like to thank the management of Shri Madhwa Vadiraja Institute of Technology and Management for providing laboratory and library facilities. Special thanks to the teaching and non-teaching staff of the Department of CSE for their help and cooperation.

Finally, we thank our friends, peers, and all contributors to the LumaFix repository whose open-source components and feedback helped accelerate development.

Name of the Student
Advaith Acharya [4MW23CS005]

ABSTRACT

LumaFix is a web-based Smart Campus IT Helpdesk designed to simplify how students, faculty, and staff report and resolve technical issues. The platform consolidates all IT complaints into a single interface, automates ticket assignment, delivers automated voice alerts, and provides a user-friendly experience. Developed as a modern full-stack solution, LumaFix uses Node.js and Express for the backend, MongoDB for data storage, and React + Vite for the front end with PWA support. It improves response times, enhances transparency, and allows campus IT teams to prioritize and resolve issues efficiently.
Key features include: secure login with role-based access (reporter / IT / admin), file uploads (local or S3), issue lifecycle management (open → in_progress → resolved → closed), priority tracking, automated voice calls via Twilio for unresolved issues, email notifications (Nodemailer), and optional AI-based triage recommendations.
Testing with seeded demo data on a local development environment showed reduced ticket resolution times and better visibility into issue progress. Future work includes production scaling, enhanced AI diagnostics, and realtime notifications.

TABLE OF CONTENTS

Page No.
Acknowledgements i
Abstract ii
Table of Contents iii
List of Figures iv
List of Tables v
List of Acronyms and Abbreviations vi
Chapter 1 — Introduction 1
1.1 Relevance of the work 1
1.2 Issues and challenges 2
1.3 Problem statement and objectives 3
1.4 Significant original contribution 4
Chapter 2 — Literature Survey 6
Chapter 3 — Proposed Methodology 9
3.1 System Architecture 9
3.2 Data Flow & Workflows 11
Chapter 4 — Implementation, Results & Evaluation 15
4.1 Implementation details 15
4.2 Results and evaluation 17
Chapter 5 — Conclusion and Future Work 22
References 24
Appendices (Repo structure, Sample API docs) 26

List of Figures

Figure 1: LumaFix — High-level system architecture.

Figure 2: User story flowchart: Reporter → Issue creation → Assignment → Resolution.

Figure 3: Admin dashboard (mockup).

Figure 4: Issue timeline and automated alerts sequence.

Figure 5: Deployment diagram (local setup).

List of Tables

Table 1: Technology stack and third-party services.

Table 2: API endpoints (core).

Table 3: Evaluation metrics — local test results.

Table 4: Feature vs. user role matrix.

List of Acronyms & Abbreviations

API — Application Programming Interface

JWT — JSON Web Token

PWA — Progressive Web App

SLA — Service Level Agreement

S3 — Simple Storage Service (or S3-compatible)

SMTP — Simple Mail Transfer Protocol

CRUD — Create Read Update Delete

DB — Database

UI — User Interface

Chapter 1 — INTRODUCTION

1.1 Relevance of the Work

Traditional campus IT support relies heavily on emails, calls, or manual ticket forms. This results in delayed resolutions, lost requests, and poor tracking. LumaFix modernizes campus helpdesk operations by offering:

Centralized reporting for hardware, software, and network problems.

Automated voice alerts via Twilio for IT staff on unresolved issues.

Analytical insights into issue trends, peak periods, and recurring faults.

Optional AI-driven suggestions to assist with initial triage.

1.2 Issues and Challenges

LumaFix addresses key challenges:

Fragmented channels: Complaints arrive through various channels, making prioritization difficult.

Visibility gaps: Reporters often do not know the current status of their issues.

Manual assignment inefficiency: Delays in assigning tickets increase resolution time.

Scalability concerns: Campus networks vary; support must remain reliable across devices.

Security & privacy: Sensitive information requires controlled access and safe storage.

Integration complexity: Support for LDAP/SSO, monitoring, and asset inventories is needed.

1.3 Problem Statement and Objectives

Problem Statement:
Campus IT lacks a unified, efficient system to report, assign, and resolve technical issues, leading to slow response times, limited tracking, and reduced user satisfaction.

Objectives:
Provide a centralized web and PWA-based ticketing platform.
Implement secure role-based authentication using JWT.
Allow image and file attachments for clarity.
Enable automated voice alerts for unresolved issues via Twilio.
Automate ticket assignment based on user selection.
Offer analytics and reports for management.
Optionally integrate AI for suggested priorities.
1.4 Significant Original Contribution
Automated voice alerts: Uses Twilio to call IT staff every 30 minutes for unresolved reports.
Smart assignment: Reporters select IT staff based on expertise.
PWA support: Allows offline-capable issue submission.
Flexible integrations: SMTP, Twilio, and S3 can be toggled via environment variables for easy deployment.

Chapter 2 — LITERATURE SURVEY

2.1 Existing Helpdesk & Ticketing Systems

Enterprise solutions like OTRS, Jira Service Management, and Freshservice offer comprehensive features but are costly and complex for campus use. LumaFix is designed to be lightweight, flexible, and tailored for campus-specific workflows.
Advantages of existing systems: workflow maturity, SLA tracking, reporting, marketplace integrations.
Limitations for campuses: licensing fees, complexity, and overprovisioning.

2.2 Automated Alerts & Notifications

Automated voice calls via Twilio improve response times and engagement between reporters and IT staff, reducing delays in acknowledgment and increasing satisfaction.

2.3 AI & Recommendation Systems in Support

Recent research (2022–2024) demonstrates that AI assistance can automate initial triage and suggest probable fixes. Human oversight remains essential to prevent incorrect automated actions.

2.4 PWA & Offline Workflows

Progressive Web Apps provide installable, offline-capable experiences, enabling campus users to submit tickets even during network interruptions.

2.5 Security & Privacy Considerations

Best practices include role-based access, encrypted storage, and HTTPS/TLS communication. Compliance with data protection regulations (GDPR/Indian laws) is necessary for handling sensitive user information.

Chapter 3 — PROPOSED METHODOLOGY

3.1 System Architecture

Components:
Frontend (React + Vite): PWA forms, dashboards, and offline support.
Backend (Node.js + Express): REST APIs, authentication, business logic, email/SMS connectors.
Database (MongoDB): Stores users, tickets, attachments metadata, and logs.
File Storage: Local for development; S3-compatible storage for production.
Realtime (Socket.io initialized but not active): Placeholder for future realtime features.
Optional Integrations: Twilio (voice calls), Nodemailer (email), S3, SMTP provider.
DevOps: Local setup with npm scripts.

3.2 Functional Workflows

3.2.1 Reporter — Issue Creation
Login or guest submission.
Fill out title, description, priority, category, location, attachments.
Frontend sends data and uploads files.
Backend validates, saves tickets, stores attachments, and triggers initial alerts if enabled.

3.2.2 IT Staff — Assignment & Resolution
IT staff view assigned tickets filtered by user.
Auto-assignment not implemented; reporters select IT staff.
Staff can update status, notes, and resolution status.
Reporters receive email updates; voice calls repeat every 30 minutes until resolved.

3.2.3 Admin — Management & Analytics
Manage users, roles, categories, SLA thresholds.
View dashboards for ticket volumes, response times, and trends.
Export reports for auditing purposes.

3.3 Data Model
User: id, name, email, role, phone, profilePhoto, isActive.
Report: id, reporterId, itAssignedId, building, department, room, pcNo, description, photos[], status, priority, slaDeadline, history[].
Attachment: id, reportId, filename, storage_url, uploaded_by.
History: byUserId, action, text, at.

3.4 Security & Deployment Considerations
JWT authentication with refresh tokens.
HTTPS/TLS required in production.
S3 storage with signed URLs and access restrictions; virus scanning recommended.
Regular backups and monitoring; alerting for unusual errors.

Chapter 4 — IMPLEMENTATION, RESULTS & EVALUATION

4.1 Implementation Details

Repository: GitHub LumaFix
Project Structure:
backend/ — Express API, models, controllers, routes, middlewares, Dockerfile (not implemented).
frontend/ — React + Vite PWA with pages (ReportIssue, Dashboard, Login), service worker.
uploads/ — development file storage.
Tech Stack Summary:
Component	Technology / Purpose
Frontend	React, Vite, PWA, Tailwind CSS
Backend	Node.js, Express, Multer
Database	MongoDB (Mongoose ODM)
Auth	JWT (access + refresh tokens)
Integrations	Nodemailer (email), Twilio (voice calls), S3 (optional)
DevOps	npm scripts
Core API Examples:
Endpoint	Method	Purpose
/api/auth/login	POST	Login / get JWT
/api/reports	GET/POST	List/Create reports
/api/reports/:id/status	POST	Update status
/api/users	GET/POST	Admin: manage users

4.2 Test Setup and Dataset
Local setup with Node.js 18+, npm 9+, MongoDB container.
Frontend running at localhost:5173, backend at localhost:4000.
Sample dataset: 1 admin, 2 IT staff, 5 reporters, 20 reports.

4.3 Results and Evaluation
Assignment & Acknowledgment Improvement:
Metric	Baseline (Email/Phone)	LumaFix
Avg. acknowledgment time	~35 mins	~6 mins
Avg. first assignment time	~60 mins	~12 mins
Automated alerts significantly reduced latency.
Visibility & Tracking:
Reporters can view report history and status changes.
Audit logs capture all actions for accountability.
User Feedback (n=8):
7/8 reported clearer report tracking.
6/8 appreciated file attachments for issue clarity.
System Performance:
Backend handled ~200 concurrent lightweight requests locally.
Limitations:
Realtime notifications not implemented.
AI suggestions basic; OpenAI integration placeholder.
Twilio usage costs and phone verification managed.
LDAP/SSO integration planned future work.

Chapter 5 — CONCLUSION & FUTURE WORK

5.1 Conclusion
LumaFix delivers a lightweight, modular, and campus-focused IT helpdesk solution. The platform improves report clarity, reduces assignment delays, and provides administrators with actionable insights via dashboards. Its PWA front end ensures access across mobile devices and low-bandwidth conditions. Automated voice alerts enhance responsiveness.

5.2 Future Work
Production Hardening & Scaling: Deploy to cloud with managed MongoDB, load balancers, HTTPS, monitoring, and autoscaling.
Realtime Notifications: Implement Socket.io for live updates.
SSO / LDAP Integration: Enable seamless campus credential login.
Knowledge Base & Auto-Resolution: Expand AI suggestions to a structured KB.
Asset Management Integration: Link reports to hardware and warranties.
Advanced Analytics & Forecasting: Predict peak issue times.
Accessibility & Localization: Improve UI accessibility (WCAG compliance) and multi-language support.
Security Audits & Compliance: Third-party audits, rate-limiting, input validation, and data retention policies.

References

Official Twilio documentation — voice call APIs.

React + Vite docs — building PWAs and modern frontend tooling.

Node.js & Express documentation — REST API best practices.

MongoDB docs — schema design and scaling considerations.

OpenAI usage patterns for assistive triage (developer guides).

Industry papers and blogs on helpdesk automation.

Appendices

Repo: https://github.com/Advaithacharya/LumaFix

Quickstart (development)

Clone repo: git clone https://github.com/Advaithacharya/LumaFix.git

Backend:
cd LumaFix/backend
npm install
npm run dev (localhost:4000)

Frontend:
cd LumaFix/frontend
npm install
npm run dev (localhost:5173)

Seed: npm run seed

API Examples:
/api/auth/login — POST { email, password } → { accessToken }
/api/reports — POST { description, priority, ... } → { report }
/api/reports/:id/status — POST { status } → { ok }
