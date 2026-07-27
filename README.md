# Task Manager (React + Express + MongoDB)

A full-stack to-do list app with JWT authentication.

## Project structure

```
project/
  backend/     Express API + MongoDB (Mongoose) + JWT auth
  frontend/    React app (Create React App)
```

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
```

Open `.env` and set `JWT_SECRET` to a long random string
(e.g. run `openssl rand -hex 32` and paste the output).

Make sure MongoDB is running locally, then:

```bash
npm install
npm start
```

Server runs on http://localhost:7777

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm start
```

App runs on http://localhost:3000

## Usage

1. Open http://localhost:3000 — you'll see the Login screen.
2. Click "Register", create a username/password.
3. Switch to "Login" and sign in.
4. Add, complete, and delete tasks. Each task is tied to your account.
5. "Logout" clears your session and returns you to the login screen.

## Notes

- The backend refuses to start if `JWT_SECRET` is missing from `.env` — this is intentional.
- Tasks are scoped per-user: you can only see/edit/delete your own tasks.
- Passwords are hashed with bcrypt before being stored.
