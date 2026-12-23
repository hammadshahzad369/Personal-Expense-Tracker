# Personal Expense Tracker

A full-stack web app for recording income and expenses and seeing your balance at a glance. Add, edit, delete, search and filter transactions, with everything saved in a cloud database.

> **Status:** in development. The steps below describe the planned project layout, and live links will be added after deployment.

## Features

- List all transactions, newest first
- Add and edit transactions, with validation in the form and on the server
- Delete a transaction after a confirmation prompt
- Search by title and filter by category (Food, Travel, Bills, Other)
- Summary cards for Total Income, Total Expense and Balance
- Loading and error messages, with a retry option
- Responsive layout for desktop and mobile

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React (Vite), CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas with Mongoose |
| Hosting | Vercel |

## Project structure

```
├── backend/     Express REST API
└── frontend/    React app
```

## Getting started

You need [Node.js](https://nodejs.org/) (a current LTS version), npm and a MongoDB Atlas connection string.

### 1. Clone the repository

```bash
git clone https://github.com/hammadshahzad369/Personal-Expense-Tracker.git
cd Personal-Expense-Tracker
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create `backend/.env` with these variables, then start the server:

| Variable | Description |
| --- | --- |
| `PORT` | Local port for the API |
| `MONGO_URI` | MongoDB Atlas connection string |
| `CLIENT_URL` | Frontend address allowed by CORS, with no trailing slash |

```bash
node src/index.js
```

### 3. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
```

Create `frontend/.env` with this variable, then start the app:

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend address, with no trailing slash |

```bash
npm run dev
```

Open the address that Vite prints in the terminal. Never commit `.env` files, because they hold private values.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/transactions` | Get all transactions |
| GET | `/api/transactions/:id` | Get one transaction |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
