# 🌱 GreenTrack – Environmental Project Management System

## 1. Project Overview

GreenTrack is a full-stack web application developed to help organizations manage environmental and sustainability initiatives.

It provides a centralized platform to create and monitor environmental projects, track project progress, record environmental metrics, manage activities, and generate reports.

The application includes role-based access for Admin, Manager, and Staff users.

## 2. Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST APIs |
| Data Visualization | Recharts |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 3. Key Features

- User registration and login.
- Secure authentication and role-based authorization.
- Environmental project creation and management.
- Project progress tracking.
- Environmental metrics recording.
- Activity management.
- Dashboard with project statistics.
- Notifications.
- Project reports and CSV export.
- Admin user management.

## 4. User Roles

| Role | Access |
|---|---|
| Admin | User management, project editing and deletion, reports and dashboard. |
| Manager | Project creation, project tracking, activities and reports. |
| Staff | Project viewing, project creation and environmental activity tracking. |

## 5. Project Structure

GreenTrack/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── package.json
│
├── database/
│   └── greentrack.sql
│
├── .gitignore
└── README.md

## Installation and Instructions to Run

Follow these steps to set up and run GreenTrack locally.

### Prerequisites

Install the following software:

- Node.js and npm
- MySQL Server
- MySQL Workbench
- Visual Studio Code
- Git

### Step 1: Clone the Repository

Open a terminal and execute:

git clone https://github.com/Ruchithav04/GreenTrack.git

Navigate to the project folder:

cd GreenTrack

### Step 2: Configure the Database

1. Open MySQL Workbench.
2. Connect to your MySQL server.
3. Open the file database/greentrack.sql.
4. Execute the SQL script.

This creates the greentrack_db database and the required tables.

### Step 3: Configure and Run the Backend

Open a terminal inside the project folder:


cd backend
npm install


Create a .env file inside the backend folder.

Add your local database configuration:


PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=greentrack_db
JWT_SECRET=your_secret_key


Replace the placeholder values with your own credentials.

Start the backend server:

npm run dev


The backend server should run on:

http://localhost:5000

### Step 4: Configure and Run the Frontend

Open a new terminal in VS Code.

Navigate to the frontend folder:

cd frontend

Install the dependencies:

npm install

Start the frontend development server:

npm run dev


Vite will display a local URL, usually:

http://localhost:5173

Open that URL in your browser to access GreenTrack.

### Step 5: Login and Use the Application

1. Open the GreenTrack application.
2. Register a new Manager or Staff account.
3. Log in using your registered credentials.
4. Use the dashboard to view environmental project information.
5. Create projects and track environmental metrics.
6. Admin users can manage registered users and project permissions.

### Important Notes

- Run MySQL before starting the backend.
- Keep the backend and frontend terminals running simultaneously.
- Ensure the backend database configuration matches your local MySQL setup.

## Application Access

- Frontend:http://localhost:5173
- Backend: http://localhost:5000
- Database: greentrack_db.

## 7. API Testing

Postman can be used to test the backend REST APIs.

The application includes API modules for:

- Authentication
- Users
- Projects
- Activities
- Environmental Metrics
- Notifications
- Dashboard
- Reports

## 8. Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control.
- Environment variables for sensitive credentials.
- Protected backend API routes.

## 9. Project Objective

GreenTrack aims to support environmental sustainability initiatives through digital project management, progress monitoring, environmental impact tracking, and reporting.

---

**Developed using React.js, Node.js, Express.js and MySQL.**
