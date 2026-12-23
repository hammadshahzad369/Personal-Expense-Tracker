# Personal Expense Tracker

A full-stack web app for recording income and expenses and seeing your balance at a glance. Add, edit, delete, search and filter transactions, with everything saved in a cloud database.

- **Live app:** https://frontend-six-phi-ii2tbpz187.vercel.app
- **Live API:** https://backend-ivory-two-49.vercel.app

## Features

- Create an account, log in and log out, with each person seeing only their own records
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
├── backend/
│   └── src/
│       ├── config/        MongoDB connection
│       ├── controllers/   Logic for each endpoint
│       ├── middleware/    Login check, id check, security and error handling
│       ├── models/        Mongoose schemas
│       ├── routes/        API routes
│       └── utils/         Validation, passwords and sessions
└── frontend/
    └── src/
        ├── api/           Calls to the backend
        ├── components/    React components
        └── utils/         Formatting and form validation
```

## Getting started

You need [Node.js](https://nodejs.org/) 22 or newer, npm and a MongoDB Atlas connection string.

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

Copy `.env.example` to `.env`, fill in your own values, then start the server:

| Variable | Description |
| --- | --- |
| `PORT` | Local port for the API |
| `MONGO_URI` | MongoDB Atlas connection string |
| `CLIENT_URL` | Frontend addresses allowed by CORS, separated by commas, with no trailing slash |

```bash
npm start
```

### 3. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
```

Start the app. It forwards `/api` requests to `http://localhost:5000`, so keep `PORT` at 5000 or change `vite.config.js` to match.

```bash
npm run dev
```

Open the address that Vite prints in the terminal. Never commit `.env` files, because they hold private values.

If you host the backend at a different address, change it under `rewrites` in `frontend/vercel.json`. The web app reaches the API through its own address, which keeps the login cookie private to it.

## API endpoints

Logging in sets a cookie. Every `/api/transactions` request needs it and answers 401 without it. In Postman, send the login request first and the cookie is then sent for you.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create an account with an email and password |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Get the logged-in user, or null |
| GET | `/api/transactions` | Get all transactions |
| GET | `/api/transactions/:id` | Get one transaction |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
