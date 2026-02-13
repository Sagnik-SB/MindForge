# MindForge

A Stranger Things-inspired web application featuring quizzes, typing speed tests, and a user dashboard.

## Prerequisites

- Node.js installed
- MySQL Server installed and running

## How to Run

### 1. Database Setup

1.  Make sure your MySQL server is running.
2.  Open the `database/schema.sql` file.
3.  Execute the SQL script in your MySQL client to create the database and tables.
    - You can often do this by running: `mysql -u root -p < database/schema.sql` (requires mysql command line tool).
4.  Check the `.env` file in the root directory and ensure the database credentials (`DB_USER`, `DB_PASSWORD`) match your local MySQL setup.

### 2. Backend Setup

1.  Open a terminal.
2.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    You should see: `Server is running on port 3000.`

### 3. Frontend Access

1.  Since the backend serves the frontend files statically, you can access the application by opening your browser and creating to:
    `http://localhost:3000`

## Features

- **Authentication**: Sign up and Login.
- **Dashboard**: View your stats.
- **Quiz Mode**: Test your knowledge.
- **Typing Mode**: Test your typing speed.
