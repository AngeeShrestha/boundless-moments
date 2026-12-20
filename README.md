# Boundless Moments

A photography portfolio website built with React and Express. Visitors can browse the portfolio, filter and view the gallery, and send messages. An admin can log in to add and delete gallery items.

## Features

- Responsive portfolio and gallery pages with tag filtering and a fullscreen lightbox
- Contact form that saves messages on the server
- Admin login using bcrypt-hashed passwords and JWT authentication
- Admin panel to add and delete gallery items (protected API routes)

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Framer Motion
- **Backend:** Node.js, Express, JSON-file storage
- **Auth:** bcryptjs, jsonwebtoken

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/AngeeShrestha/boundless-moments.git
cd boundless-moments
npm install
cd backend
npm install
```

### 2. Set up the backend environment

Copy `backend/.env.example` to `backend/.env` and fill in the values.

To create the admin password hash:

```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"
```

### 3. Run it

Backend (from the `backend` folder):

```bash
node server.js
```

Frontend (from the project root, in a second terminal):

```bash
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). The admin panel is at `/admin`.

## Project Structure

```
boundless-moments/
├── src/          # React frontend
├── public/
└── backend/      # Express API (server.js, authMiddleware.js, data/)
```

## Future Improvements

- Image uploads instead of image URLs
- Move storage to MongoDB
- Deploy frontend and backend online