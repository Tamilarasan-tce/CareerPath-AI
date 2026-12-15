# CareerPath AI

A full-stack career guidance and skill assessment platform built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and Mongoose.

## Features

- JWT registration and login
- Protected student dashboard and profile
- Technical, soft-skills, and aptitude assessments
- Server-calculated scores and MongoDB assessment history
- Transparent career matching and skill-gap analysis
- Personalized learning roadmaps with saved task progress
- Protected administrator routes and platform statistics

## Requirements

- Node.js 20+
- MongoDB Community Server or MongoDB Atlas

## Installation

```bash
cd careerpath-ai
npm run install:all
```

Copy the environment templates:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Update `backend/.env` with your MongoDB URI and JWT secret.

## Seed data

```bash
npm run seed
```

The seed creates 10 careers, 21 assessment questions, and an administrator account:

- Email: `admin@careerpath.ai`
- Password: `Admin@123`

## Run locally

Start MongoDB, then run:

```bash
npm run dev
npm run frontend
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000/api`.

## Deployment

Deploy `frontend/` as a Vite project (for example, on Vercel) and set:

- `VITE_API_URL=https://<your-backend-host>/api`

Deploy `backend/` as a Node web service (for example, on Render) with:

- Build command: `npm install`
- Start command: `npm start`
- `MONGODB_URI`: your MongoDB Atlas connection string
- `JWT_SECRET`: a long, unique secret
- `JWT_EXPIRES_IN=7d`
- `CLIENT_URL`: the exact deployed frontend origin, without a trailing slash
- `NODE_ENV=production`

The backend health check is `/api/health`. A healthy deployment must return
`"database":"connected"`. If it reports `disconnected`, verify the Atlas URI and
Atlas network access configuration before testing signup or login.

## Build

```bash
npm run build
```
