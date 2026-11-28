# ResolveIT – IT Support Ticket Tracker

A full-stack IT Support Ticket Management System developed as part of the **JBMatrix Technology Pvt. Ltd. React.js + MySQL Technical Assignment**.

The application helps IT support teams create, manage, update, search, and close support tickets through a user-friendly interface.

---

## 1. Project Overview

ResolveIT is a web-based IT Support Ticket Tracker that allows users to manage IT-related issues efficiently.

The application provides ticket creation, ticket listing, editing, status management, title searching, and status filtering.

The system uses React.js for the frontend, Node.js and Express.js for backend APIs, and MySQL for database management.

## 2. Technologies Used

### Frontend Technologies
- **React.js** – Building reusable UI components.
- **Vite** – Frontend development server and build tool.
- **JavaScript (ES6+)** – Application logic.
- **HTML5** – Web page structure.
- **CSS3** – Styling and responsive layouts.
- **Axios** – HTTP requests to backend APIs.

### Backend Technologies
- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework for REST APIs.
- **MySQL** – Relational database.
- **mysql2** – MySQL database connectivity.
- **dotenv** – Managing environment variables.
- **Middleware** – Request validation and centralized error handling.

### Development Tools
- **Visual Studio Code** – Code editor.
- **MySQL Workbench** – Database management.
- **Postman** – API testing.
- **Git & GitHub** – Version control and source code hosting.
- **npm** – Package management.

## 3. Project Features

- Create new support tickets.
- Automatically generate ticket IDs.
- View all available tickets.
- Edit existing ticket information.
- Update ticket status.
- Close tickets by changing their status to Closed.
- Search tickets by title.
- Filter tickets by status.
- Apply title search and status filtering together through the backend API.
- Display tickets in newest-first order.
- Form validation with clear error messages.
- Loading, empty, and error states.
- Update ticket lists without refreshing the browser.
- Store ticket information in MySQL.

## 4. Ticket Information

Each ticket contains the following fields:

| Field | Description |
|---|---|
| Ticket ID | Automatically generated |
| Title | Required, 5–100 characters |
| Description | Required, maximum 500 characters |
| Category | Hardware, Software, Network |
| Priority | Low, Medium, High |
| Status | Open, In Progress, Closed |
| Created At | Automatically generated timestamp |

New tickets should have the default status **Open**.

## 5. Project Folder Structure

```text
resolveit-ticket-management/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   └── ticketController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── errorMiddleware.js
│   │   │   └── ticketValidation.js
│   │   │
│   │   ├── routes/
│   │   │   └── ticketRoutes.js
│   │   │
│   │   ├── services/
│   │   │   └── ticketService.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── database/
│   └── schema.sql
│
└── README.md
```

## 6. Installation and Setup Guide

Follow these steps to run the project on your local machine.

### Step 1: Install Prerequisites

Install the following software:

1. Node.js
2. npm
3. MySQL Server
4. MySQL Workbench
5. Visual Studio Code

### Step 2: Clone the Repository

Open your terminal and execute:

```bash
git clone <your-github-repository-url>
```

Navigate to the project directory:

```bash
cd resolveit-ticket-management
```

### Step 3: Set Up the MySQL Database

1. Open MySQL Workbench.
2. Connect to your MySQL server.
3. Create a database:

```sql
CREATE DATABASE resolveit_db;
```

4. Open the `database/schema.sql` file.
5. Execute the SQL script to create the tickets table and insert sample records.

**Note:** The assignment requires at least five sample tickets with varied statuses and priorities. Add and verify these records in the SQL script before submission.

### Step 4: Configure the Backend

Open a terminal in VS Code.

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder.

Example configuration:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=resolveit_db
```

Replace the placeholder database password with your actual MySQL password.

Never upload your real `.env` file to GitHub.

### Step 5: Start the Backend Server

Inside the backend directory, execute:

```bash
npm run dev
```

The backend server should start on:

```text
http://localhost:5000
```

### Step 6: Configure the Frontend

Open another terminal in VS Code.

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 7: Start the React Application

Execute:

```bash
npm run dev
```

Vite will provide a local development URL, normally:

```text
http://localhost:5173
```

Open this URL in your browser.

Your frontend should now communicate with the backend API.

## 7. Backend API Endpoints

Base URL:

```text
http://localhost:5000/api
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/tickets` | Fetch all tickets |
| GET | `/tickets?search=printer` | Search tickets by title |
| GET | `/tickets?status=Open` | Filter tickets by status |
| GET | `/tickets?search=printer&status=Open` | Search and filter together |
| POST | `/tickets` | Create a new ticket |
| PUT | `/tickets/:id` | Update an existing ticket |

### Example: Create Ticket

**POST** `/api/tickets`

Request body:

```json
{
  "title": "Printer is not working",
  "description": "Office printer is not responding.",
  "category": "Hardware",
  "priority": "High"
}
```

### Example: Update Ticket

**PUT** `/api/tickets/1`

Request body:

```json
{
  "status": "Closed"
}
```

If the requested ticket does not exist, the backend should return HTTP 404.

## 8. Database and Security

- MySQL is used for persistent ticket storage.
- Database credentials are maintained through backend environment variables.
- Parameterized SQL queries are used to protect against SQL injection.
- Backend validation checks incoming ticket information.
- Error-handling middleware manages API errors.

## 9. Testing the Application

After starting the frontend, backend, and MySQL database, verify the following:

1. Create a new ticket.
2. Check whether its ID is generated automatically.
3. Verify that its default status is Open.
4. Check whether the ticket appears in the ticket list.
5. Edit an existing ticket.
6. Change a ticket status to In Progress.
7. Close a ticket.
8. Search tickets using their titles.
9. Apply search and status filters together.
10. Refresh the browser and verify that ticket information remains available.
11. Test updating a nonexistent ticket and verify the 404 response.
12. Restart the backend and verify database persistence.

### Frontend Quality Checks

Run these commands inside the frontend directory:

```bash
npm run lint
```

```bash
npm run build
```

Resolve any errors before final submission.

## 10. GitHub Upload Instructions

Initialize Git inside the project root:

```bash
git init
```

Add project files:

```bash
git add .
```

Commit your changes:

```bash
git commit -m "Initial commit - ResolveIT Ticket Tracker"
```

Connect your GitHub repository:

```bash
git remote add origin <your-github-repository-url>
```

Push the project:

```bash
git branch -M main
git push -u origin main
```

Make sure your `.gitignore` excludes:

```gitignore
node_modules/
.env
dist/
```

Commit `.env.example` files with placeholder values instead of real credentials.

## 11. Assignment Scope

This project was developed according to the JBMatrix React.js + MySQL Technical Assignment.

The assignment requires:

- React.js frontend.
- Node.js and Express backend.
- MySQL database integration.
- Ticket creation, viewing, editing, and closing.
- Search and status filtering.
- Server-side validation.
- Parameterized SQL queries.
- HTTP 404 for nonexistent ticket updates.
- SQL schema with at least five sample tickets.
- `.env.example` file.
- README with installation steps and API documentation.

Authentication, deployment, and dashboard charts are outside the assignment scope.

## 12. Remaining Submission Checklist

Before submitting the project, verify:

- [ ] Frontend source code included.
- [ ] Backend source code included.
- [ ] MySQL schema script created.
- [ ] At least five sample tickets inserted.
- [ ] Backend `.env.example` added.
- [ ] Frontend `.env.example` added.
- [ ] README documentation completed.
- [ ] Database connection tested.
- [ ] Frontend and backend tested together.
- [ ] Search and status filtering tested together.
- [ ] Persistence after restart verified.
- [ ] No real credentials committed to GitHub.
- [ ] Final GitHub repository or ZIP prepared.

---

## Author

**Project:** ResolveIT – IT Support Ticket Tracker

**Assignment Organization:** JBMatrix Technology Pvt. Ltd.

**Technology:** React.js, Node.js, Express.js, MySQL

**Purpose:** Full-stack web development technical assignment.
