# ResolveIT – IT Support Ticket Tracker

A full-stack web application for creating, managing, searching, updating, and closing IT support tickets.

**Built with React.js, Node.js, Express.js, and MySQL**

This project was developed for the **JBMatrix Technology Pvt. Ltd. – React.js + MySQL Technical Assignment**.

---

## Table of Contents

- [1. Introduction](#1-introduction)
- [2. Project Objective](#2-project-objective)
- [3. Technologies Used](#3-technologies-used)
- [4. Application Features](#4-application-features)
- [5. Application Workflow](#5-application-workflow)
- [6. Project Architecture](#6-project-architecture)
- [7. Project Folder Structure](#7-project-folder-structure)
- [8. Ticket Fields and Rules](#8-ticket-fields-and-rules)
- [9. MySQL Database](#9-mysql-database)
- [10. Prerequisites](#10-prerequisites)
- [11. Installation and Setup](#11-installation-and-setup)
- [12. Environment Variables](#12-environment-variables)
- [13. Running the Application](#13-running-the-application)
- [14. Backend API Documentation](#14-backend-api-documentation)
- [15. Validation and Error Handling](#15-validation-and-error-handling)
- [16. Testing the Application](#16-testing-the-application)
- [17. Troubleshooting](#17-troubleshooting)
- [18. Git and GitHub](#18-git-and-github)
- [19. JBMatrix Assignment Compliance](#19-jbmatrix-assignment-compliance)
- [20. Current Verification and Remaining Work](#20-current-verification-and-remaining-work)
- [21. Future Enhancements](#21-future-enhancements)
- [22. Project Information](#22-project-information)

---

## 1. Introduction

ResolveIT is a web-based IT Support Ticket Tracker designed to help an IT support team keep track of technical issues reported by users.

In an organization, employees may face issues related to hardware, software, or network connectivity. These issues need to be recorded, prioritized, assigned a status, and tracked until they are resolved.

ResolveIT provides a central place to manage these support tickets. A user can create a ticket, view existing tickets, edit ticket details, search by title, filter by status, and close a ticket when the issue has been resolved.

The application is divided into two main parts:

- **Frontend:** A React.js application that provides the user interface.
- **Backend:** A Node.js and Express.js application that handles API requests and communicates with the MySQL database.

MySQL stores the ticket records so that the information is not lost when the browser is refreshed or the application is restarted.

## 2. Project Objective

The objective of this project is to build a simple and usable IT Support Ticket Tracker using React.js, a backend API, and MySQL.

The application is intended to support the following activities:

1. Create a new IT support ticket.
2. Generate a unique ticket ID automatically.
3. Store the ticket details in MySQL.
4. Display tickets in newest-first order.
5. View and edit ticket information.
6. Change the status of a ticket.
7. Close a ticket by setting its status to `Closed`.
8. Search tickets by title.
9. Filter tickets by status.
10. Apply title search and status filtering together through the ticket-list API.
11. Validate ticket information on the server.
12. Keep ticket information available after a page refresh or application restart.

The project follows the scope of the JBMatrix assignment. Authentication, deployment, and dashboard charts are not required by the assignment.

## 3. Technologies Used

The project uses the following technologies and tools.

### 3.1 Frontend Technologies

| Technology | Purpose |
|---|---|
| React.js | Builds the user interface using reusable components |
| Vite | Runs the frontend development server and creates the production build |
| JavaScript (ES6+) | Implements frontend application logic |
| HTML5 | Provides the structure of the web application |
| CSS3 | Handles layout, styling, and responsive presentation |
| Axios | Sends HTTP requests from the frontend to the backend API |

### 3.2 Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | Runs JavaScript code on the server |
| Express.js | Creates the backend server and REST API routes |
| MySQL | Stores ticket information in a relational database |
| `mysql2` | Connects the Node.js backend to MySQL |
| `dotenv` | Loads database and server configuration from environment variables |
| Express middleware | Validates requests and handles errors |

### 3.3 Database Technologies

| Technology | Purpose |
|---|---|
| MySQL Server | Runs the database and stores application records |
| MySQL Workbench | Provides a graphical interface to manage the database and execute SQL queries |
| SQL | Creates tables, inserts records, retrieves tickets, and updates ticket information |
| MySQL connection pool | Allows the backend to reuse database connections |

### 3.4 Development Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Writing and managing project source code |
| MySQL Workbench | Database creation, inspection, and query execution |
| npm | Installing and managing project dependencies |
| Git | Tracking source-code changes |
| GitHub | Hosting and sharing the project repository |
| Postman (optional) | Manually testing backend API requests |

## 4. Application Features

### 4.1 Create Tickets

The application provides a form to create a new support ticket. The ticket contains a title, description, category, and priority.

The ticket ID and creation timestamp are intended to be generated automatically by the database. New tickets should have the default status `Open`.

### 4.2 View Tickets

The dashboard displays the available tickets. The ticket list includes:

- Ticket ID
- Title
- Category
- Priority
- Status
- Creation date

The description is available in the ticket details or edit form.

### 4.3 Edit Tickets

Existing ticket information can be updated through the edit form. The supported ticket fields include title, description, category, priority, and status.

### 4.4 Close Tickets

A ticket can be closed by changing its status to `Closed`.

### 4.5 Search Tickets

Users can search for tickets using text from the ticket title.

### 4.6 Filter Tickets

Users can filter tickets according to their status:

- Open
- In Progress
- Closed

The backend list API accepts both a title-search parameter and a status parameter in the same request.

### 4.7 Application States

The frontend includes user-interface states for:

- Loading data
- Displaying an empty ticket list
- Displaying an error
- Showing toast notifications for actions

### 4.8 Database Persistence

Ticket information is stored in MySQL. The application should retrieve saved records from the database rather than relying only on temporary browser state.

## 5. Application Workflow

The main application workflow is:

```text
User
 |
 v
React.js Frontend
 |
 | HTTP request using Axios
 v
Node.js + Express Backend
 |
 v
Ticket Routes
 |
 v
Validation Middleware
 |
 v
Ticket Controller
 |
 v
Ticket Service
 |
 | SQL query
 v
MySQL Database
 |
 | Query result
 v
Ticket Service
 |
 v
Controller sends JSON response
 |
 v
React frontend updates the interface
```

### Example: Creating a Ticket

1. The user fills in the create-ticket form.
2. The frontend sends the ticket information to the backend using an HTTP `POST` request.
3. Express receives the request through the ticket route.
4. Validation middleware checks the submitted information.
5. The controller calls the ticket service.
6. The service executes a parameterized SQL `INSERT` query.
7. MySQL saves the new ticket and generates its ID and creation timestamp according to the table definition.
8. The backend sends a response to the frontend.
9. The frontend updates the ticket list.

### Example: Viewing Tickets

1. The frontend requests the ticket list.
2. The backend receives the `GET` request.
3. The service retrieves ticket records from MySQL.
4. The backend returns the records as JSON.
5. The frontend displays the tickets.

## 6. Project Architecture

The backend is organized into separate folders so that each part has a clear responsibility.

| Folder/File | Responsibility |
|---|---|
| `config/db.js` | Configures the MySQL connection pool |
| `routes/` | Defines API routes |
| `controllers/` | Handles incoming requests and outgoing responses |
| `services/` | Contains ticket-related database operations |
| `middleware/` | Validates requests and handles errors |
| `app.js` | Configures the Express application |
| `server.js` | Connects to the database and starts the server |

The frontend is also divided into reusable components, pages, services, and styles.

- **Components:** Reusable interface elements such as ticket cards, forms, navigation, filters, and notifications.
- **Pages:** Main application pages, including the dashboard.
- **Services:** Functions that communicate with the backend API.
- **Styles:** CSS files used to style the application.

## 7. Project Folder Structure

The following is the main project structure. The `database/schema.sql` and `.env.example` files should be included in the final repository as part of the assignment submission.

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
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

### Important Source Files

| File | Description |
|---|---|
| `backend/src/config/db.js` | MySQL database connection configuration |
| `backend/src/server.js` | Starts the backend server |
| `backend/src/app.js` | Express application configuration |
| `backend/src/routes/ticketRoutes.js` | Ticket API route definitions |
| `backend/src/controllers/ticketController.js` | Ticket request handling |
| `backend/src/services/ticketService.js` | Ticket database queries |
| `backend/src/middleware/ticketValidation.js` | Request validation |
| `backend/src/middleware/errorMiddleware.js` | Centralized error handling |
| `frontend/src/pages/Dashboard.jsx` | Main ticket dashboard |
| `frontend/src/services/ticketService.js` | Frontend API functions |
| `frontend/src/components/` | Reusable React components |

## 8. Ticket Fields and Rules

Each ticket contains the following fields, as specified in the assignment.

| Field | Requirement |
|---|---|
| Ticket ID | Generated automatically |
| Title | Required, 5–100 characters |
| Description | Required, maximum 500 characters |
| Category | Hardware, Software, or Network |
| Priority | Low, Medium, or High |
| Status | Open, In Progress, or Closed |
| Created At | Generated automatically |

### Ticket Status

| Status | Meaning |
|---|---|
| Open | A newly created ticket or an issue that is waiting to be handled |
| In Progress | The issue is currently being worked on |
| Closed | The issue has been resolved or the ticket has been closed |

New tickets must have the status `Open` by default.

## 9. MySQL Database

MySQL is used as the relational database for storing the ticket records.

### 9.1 Database Information

| Item | Value |
|---|---|
| Database name | `resolveit_db` |
| Table name | `tickets` |
| Database server | MySQL Server |
| Database management tool | MySQL Workbench |
| Node.js database package | `mysql2` |

During development, the database was created and checked using MySQL Workbench.

The following query was executed successfully:

```sql
SELECT * FROM resolveit_db.tickets;
```

The Workbench result displayed **11 rows** and the following columns:

- `ticket_id`
- `title`
- `description`
- `category`
- `priority`
- `status`
- `created_at`

### 9.2 Role of MySQL Workbench

MySQL Workbench is used to:

1. Connect to the local MySQL Server.
2. Create and select the `resolveit_db` database.
3. View the `tickets` table.
4. Execute SQL queries.
5. Insert and inspect ticket records.
6. Check the table structure and column definitions.

### 9.3 How Node.js Connects to MySQL

The backend uses the `mysql2` package to communicate with MySQL.

1. Database credentials are stored in the backend `.env` file.
2. `backend/src/config/db.js` loads the connection configuration and creates a connection pool.
3. `backend/src/server.js` checks the database connection before starting the server.
4. The ticket service uses the connection pool to execute SQL queries.
5. The query results are returned through the API to the frontend.

### 9.4 Database Table Structure

The `tickets` table should contain these columns:

| Column | Purpose |
|---|---|
| `ticket_id` | Unique ticket identifier and primary key |
| `title` | Short title describing the issue |
| `description` | Details of the issue |
| `category` | Hardware, Software, or Network |
| `priority` | Low, Medium, or High |
| `status` | Open, In Progress, or Closed |
| `created_at` | Date and time when the ticket was created |

The table should use an automatically generated ticket ID, a default status of `Open`, and an automatically generated creation timestamp. Confirm these settings in the actual table definition.

### 9.5 SQL Queries for Database Verification

Open MySQL Workbench and connect to your local MySQL instance.

Show databases:

```sql
SHOW DATABASES;
```

Select the project database:

```sql
USE resolveit_db;
```

Show tables:

```sql
SHOW TABLES;
```

Check the table definition:

```sql
SHOW CREATE TABLE tickets;
```

View all ticket records:

```sql
SELECT * FROM tickets;
```

Count the records:

```sql
SELECT COUNT(*) AS total_tickets
FROM tickets;
```

View tickets newest first:

```sql
SELECT *
FROM tickets
ORDER BY created_at DESC, ticket_id DESC;
```

Count tickets by status:

```sql
SELECT status, COUNT(*) AS total
FROM tickets
GROUP BY status;
```

Count tickets by priority:

```sql
SELECT priority, COUNT(*) AS total
FROM tickets
GROUP BY priority;
```

### 9.6 Database Setup Script

The assignment requires a SQL file that creates the database table and inserts at least five sample tickets with varied statuses and priorities.

The script should be stored in:

```text
database/schema.sql
```

The SQL script should include:

- Database creation or selection.
- Ticket table creation.
- Primary key and automatic ID generation.
- Required fields and allowed values.
- Default status of `Open`.
- Automatically generated `created_at` timestamp.
- At least five sample ticket records with varied statuses and priorities.

The local database already contains records, but the SQL setup script must also be included in the repository so that the database can be recreated on another computer.

Do not drop or overwrite the existing database just to create the submission script. Back up existing records before making schema changes.

## 10. Prerequisites

Install the following software before running the project:

1. **Node.js** – JavaScript runtime.
2. **npm** – Package manager, included with Node.js.
3. **MySQL Server** – Database server.
4. **MySQL Workbench** – Graphical database management tool.
5. **Visual Studio Code** – Code editor.
6. **Git** – Version control system.

Check Node.js:

```bash
node --version
```

Check npm:

```bash
npm --version
```

Check Git:

```bash
git --version
```

## 11. Installation and Setup

Follow these steps to run the project on a local computer.

### Step 1: Get the Project

Clone the GitHub repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Open the project folder:

```bash
cd resolveit-ticket-management
```

If you are using the ZIP file, extract it and open the extracted project folder in Visual Studio Code.

### Step 2: Start MySQL Server

1. Start the MySQL Server service.
2. Open MySQL Workbench.
3. Connect to your local MySQL instance.
4. Confirm that the connection is successful.

### Step 3: Select the Database

The database used by this project is:

```text
resolveit_db
```

If the database does not exist, create it:

```sql
CREATE DATABASE resolveit_db;
```

Then select it:

```sql
USE resolveit_db;
```

If the database and table already exist, do not recreate or delete them.

### Step 4: Create or Verify the Tickets Table

Open the `database/schema.sql` file in MySQL Workbench and execute it when the file has been added to the repository.

For a new database, the table should satisfy the field and constraint requirements described in [MySQL Database](#9-mysql-database).

Check the existing table before applying any schema changes:

```sql
SHOW CREATE TABLE tickets;
```

### Step 5: Install Backend Dependencies

Open a terminal in Visual Studio Code:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

### Step 6: Configure the Backend

Create a file named `.env` inside the `backend` folder.

Example:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=resolveit_db
```

Replace `your_mysql_password` with the password configured for your local MySQL user.

Do not upload the real `.env` file to GitHub.

### Step 7: Start the Backend Server

Inside the `backend` folder, run:

```bash
npm run dev
```

The backend uses port `5000` by default, unless another port is configured.

Expected API base URL:

```text
http://localhost:5000/api
```

### Step 8: Install Frontend Dependencies

Open a second terminal in Visual Studio Code.

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

### Step 9: Configure the Frontend

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

This value tells the frontend where the backend API is running.

### Step 10: Start the Frontend

Inside the `frontend` folder, run:

```bash
npm run dev
```

Vite normally starts the application at:

```text
http://localhost:5173
```

Open the URL shown in the terminal.

### Step 11: Keep All Services Running

The application requires:

- MySQL Server running.
- Backend server running.
- Frontend development server running.

The frontend sends requests to the backend, and the backend reads and writes ticket data in MySQL.

## 12. Environment Variables

Environment variables keep configuration separate from the source code.

### Backend `.env`

Location:

```text
backend/.env
```

Example:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=resolveit_db
FRONTEND_URL=http://localhost:5173
```

### Backend `.env.example`

Location:

```text
backend/.env.example
```

Example:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=resolveit_db
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env`

Location:

```text
frontend/.env
```

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Frontend `.env.example`

Location:

```text
frontend/.env.example
```

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Commit the example files with placeholder values. Do not commit actual passwords or secret values.

## 13. Running the Application

The frontend and backend must be started in separate terminals.

### Backend Terminal

```bash
cd backend
npm install
npm run dev
```

### Frontend Terminal

```bash
cd frontend
npm install
npm run dev
```

### Application URL

```text
http://localhost:5173
```

### Backend API URL

```text
http://localhost:5000/api
```

If you change the backend port, update the frontend `VITE_API_BASE_URL` to match it and restart the frontend development server.

## 14. Backend API Documentation

The backend provides REST API endpoints for ticket operations.

### Base URL

```text
http://localhost:5000/api
```

### 14.1 Get All Tickets

**Method:** `GET`

```http
GET /api/tickets
```

Returns the available tickets in newest-first order.

### 14.2 Search Tickets by Title

**Method:** `GET`

```http
GET /api/tickets?search=printer
```

Searches ticket titles using the supplied search text.

### 14.3 Filter Tickets by Status

**Method:** `GET`

```http
GET /api/tickets?status=Open
```

Supported status values:

- `Open`
- `In Progress`
- `Closed`

### 14.4 Search and Filter Together

**Method:** `GET`

```http
GET /api/tickets?search=printer&status=Open
```

The backend list API supports applying both conditions in the same request.

### 14.5 Create a Ticket

**Method:** `POST`

```http
POST /api/tickets
```

Example request body:

```json
{
  "title": "Printer is not working",
  "description": "The office printer is not responding to print requests.",
  "category": "Hardware",
  "priority": "High"
}
```

The ticket ID and creation timestamp should be generated automatically by the database. The new ticket should have status `Open` by default.

### 14.6 Update a Ticket

**Method:** `PUT`

```http
PUT /api/tickets/1
```

Example request body:

```json
{
  "status": "Closed"
}
```

The update endpoint can be used to update ticket information, including the status.

If the requested ticket ID does not exist, the backend should return HTTP `404 Not Found`.

### API Endpoint Summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Get all tickets |
| GET | `/api/tickets?search=printer` | Search by title |
| GET | `/api/tickets?status=Open` | Filter by status |
| GET | `/api/tickets?search=printer&status=Open` | Search and filter together |
| POST | `/api/tickets` | Create a ticket |
| PUT | `/api/tickets/:id` | Update a ticket |

## 15. Validation and Error Handling

The backend validates ticket information before storing or updating records.

The assignment requires the following checks:

- Title is required and must contain 5–100 characters.
- Description is required and must not exceed 500 characters.
- Category must be `Hardware`, `Software`, or `Network`.
- Priority must be `Low`, `Medium`, or `High`.
- Status must be `Open`, `In Progress`, or `Closed`.
- Ticket IDs must be valid for update requests.
- Updating a ticket that does not exist must return HTTP `404`.

The backend uses parameterized MySQL queries instead of directly inserting user-provided values into SQL query strings.

The Express application also uses centralized error-handling middleware to handle application errors.

### Common HTTP Status Codes

| Status | Meaning |
|---|---|
| `200 OK` | Request completed successfully |
| `201 Created` | Ticket created successfully |
| `400 Bad Request` | Invalid request data |
| `404 Not Found` | Requested ticket or route does not exist |
| `500 Internal Server Error` | Unexpected server-side error |

## 16. Testing the Application

After starting MySQL, the backend, and the frontend, test the following features.

### 16.1 Create Ticket Test

1. Open the application in the browser.
2. Open the create-ticket form.
3. Enter a valid title.
4. Enter a description.
5. Select a category.
6. Select a priority.
7. Submit the form.
8. Confirm that the ticket appears in the list.
9. Check MySQL Workbench to confirm that the record was saved.

### 16.2 Ticket ID and Default Status Test

1. Create a new ticket.
2. Check that its ID is generated automatically.
3. Confirm that the initial status is `Open`.
4. Confirm that the creation timestamp is generated automatically.

### 16.3 Edit Ticket Test

1. Select an existing ticket.
2. Open the edit form.
3. Change its information.
4. Save the changes.
5. Confirm that the updated information is displayed.

### 16.4 Close Ticket Test

1. Open a ticket for editing.
2. Change its status to `Closed`.
3. Save the changes.
4. Confirm that the ticket displays the closed status.

### 16.5 Search Test

Search for a word that appears in a ticket title.

Example:

```text
printer
```

Confirm that matching tickets are returned.

### 16.6 Status Filter Test

Select a status such as:

```text
Open
```

Confirm that only tickets with that status are displayed.

### 16.7 Combined Search and Filter Test

Use:

```http
GET /api/tickets?search=printer&status=Open
```

Confirm that the result contains only tickets matching both conditions.

Also verify that the frontend sends the selected filters to the backend API. The current Dashboard source applies filters locally to the already-fetched ticket list, so this frontend integration needs to be checked and completed.

### 16.8 Validation Test

Try submitting:

- An empty title.
- A title shorter than 5 characters.
- A title longer than 100 characters.
- An empty description.
- A description longer than 500 characters.
- An invalid category.
- An invalid priority.

Confirm that invalid requests are rejected by the backend.

### 16.9 Persistence Test

1. Create a ticket.
2. Refresh the browser.
3. Confirm that the ticket remains in the list.
4. Stop the backend server.
5. Start the backend server again.
6. Confirm that the ticket is still available.

### 16.10 Nonexistent Ticket Test

Send an update request using an ID that does not exist:

```http
PUT /api/tickets/999999
```

Expected response:

```text
404 Not Found
```

### 16.11 Frontend Lint and Build

Open a terminal in the frontend folder.

Run the lint command:

```bash
npm run lint
```

Run the production build:

```bash
npm run build
```

Resolve any reported errors before submitting the project.

## 17. Troubleshooting

### MySQL Connection Error

Check the following:

- MySQL Server is running.
- The database name is `resolveit_db`.
- The database username is correct.
- The database password is correct.
- The `tickets` table exists.
- The backend `.env` file contains the correct values.

### Frontend Cannot Connect to Backend

Check:

- The backend server is running.
- The backend API URL is correct.
- `VITE_API_BASE_URL` is configured correctly.
- The frontend origin matches the backend CORS configuration.
- The browser console and Network tab for request errors.

Restart the Vite development server after changing frontend environment variables.

### Port Already in Use

If port `5000` or `5173` is already in use, stop the other process or configure another available port. Update the frontend API URL if the backend port changes.

### Tickets Are Not Displayed

Check:

1. MySQL Server is running.
2. The `resolveit_db` database exists.
3. The `tickets` table contains records.
4. The backend connects to the correct database.
5. The frontend is calling the correct API URL.
6. The browser Network tab for API errors.

### Missing Dependencies

Run this command inside the relevant folder:

```bash
npm install
```

## 18. Git and GitHub

The project can be uploaded to GitHub for source-code hosting and submission.

### Recommended Repository Name

```text
resolveit-ticket-tracker
```

### Repository Description

```text
A full-stack IT Support Ticket Management System built using React.js, Node.js, Express.js, and MySQL. Includes ticket creation, viewing, updating, title search, status filtering, and ticket closure.
```

### 18.1 Initialize Git

Run from the project root:

```bash
git init
```

### 18.2 Add Files

```bash
git add .
```

### 18.3 Commit Changes

```bash
git commit -m "Initial commit - ResolveIT Ticket Tracker"
```

### 18.4 Connect GitHub Repository

Create a repository on GitHub, then connect it:

```bash
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
```

### 18.5 Push to GitHub

```bash
git push -u origin main
```

### 18.6 Recommended `.gitignore`

Keep unnecessary generated files and local secrets out of the repository.

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
*.log
.DS_Store
Thumbs.db
```

Before pushing, check the files that will be committed:

```bash
git status
```

Do not upload real database passwords, secret values, or local `.env` files.

## 19. JBMatrix Assignment Compliance

The following table summarizes the assignment requirements and the project items that need to be verified.

| Assignment Requirement | Project Status |
|---|---|
| React.js frontend | Implemented |
| Node.js and Express backend | Implemented |
| MySQL database integration | Connection code and local database present; runtime verification required |
| Automatically generated ticket ID | Implemented in application/database design; verify table definition |
| Title required, 5–100 characters | Backend validation implemented |
| Description required, maximum 500 characters | Backend validation implemented |
| Category: Hardware, Software, Network | Implemented |
| Priority: Low, Medium, High | Implemented |
| Status: Open, In Progress, Closed | Implemented |
| New tickets default to Open | Verify database default |
| Automatically generated creation timestamp | Verify database default |
| Newest-first ticket list | Implemented |
| Create and edit tickets | Implemented |
| Close tickets | Implemented |
| Title search | Backend support present |
| Status filtering | Backend support present |
| Combined search and status filtering | Backend support present; frontend API integration needs completion |
| Loading, empty, and error states | Implemented |
| Update list without browser refresh | Implemented |
| Server-side validation | Implemented |
| Parameterized MySQL queries | Implemented |
| HTTP 404 for nonexistent ticket update | Implemented |
| SQL schema and at least five sample tickets | Add and verify `database/schema.sql` |
| `.env.example` | Add backend and frontend example files |
| README with setup and API documentation | Documented in this file |

## 20. Current Verification and Remaining Work

The local MySQL Workbench screenshot shows the `resolveit_db` database, the `tickets` table, and 11 records returned by a successful `SELECT` query.

The project source includes the main React frontend, Express backend, ticket routes, controllers, services, validation middleware, database configuration, and API functions.

The following items should be completed or verified before final submission:

1. Add `database/schema.sql` with table creation and at least five varied sample tickets.
2. Add `backend/.env.example`.
3. Add `frontend/.env.example`.
4. Verify the actual MySQL table definition using `SHOW CREATE TABLE tickets;`.
5. Confirm that the ticket ID is automatically generated.
6. Confirm that new tickets default to `Open`.
7. Confirm that `created_at` is generated automatically.
8. Connect the frontend search and status controls to the backend list API if the UI is to use server-side filtering.
9. Run the frontend lint and production build commands.
10. Test ticket creation, editing, closing, validation, filtering, 404 handling, and persistence after a restart.
11. Ensure that no real `.env` files or database passwords are committed to GitHub.

The assignment does not require authentication, deployment, or dashboard charts. These features are not necessary for completing the stated assignment.

## 21. Future Enhancements

The following features can be considered after all assignment requirements have been completed:

- Pagination for large ticket lists.
- More detailed ticket activity history.
- Improved accessibility and keyboard navigation.
- Automated backend API tests.
- Automated frontend component tests.
- Additional dashboard summaries.
- Deployment to a hosting platform.

These are optional improvements and are not part of the required assignment scope.

## 22. Project Information

**Project Name:** ResolveIT – IT Support Ticket Tracker

**Assignment Organization:** JBMatrix Technology Pvt. Ltd.

**Assignment:** React.js + MySQL Technical Assignment

**Frontend:** React.js, Vite, JavaScript, HTML5, CSS3, Axios

**Backend:** Node.js, Express.js

**Database:** MySQL

**Database Tool:** MySQL Workbench

**Version Control:** Git and GitHub

**Project Type:** Full-Stack Web Application

---

