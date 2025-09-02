#  Blog App

A full-stack blogging application where users can create, edit, and delete posts, while an Admin Panel allows admins to manage users, posts, and comments. All CRUD operations use REST APIs, while GraphQL Subscriptions power realtime updates for comments and likes.

## 🔹 Tech Stack

- **Frontend**: Next.js, React.js
- **Backend**: Node.js, Express.js, GraphQL Subscriptions with Apollo Server
- **Database**: MongoDB (users, posts, comments, likes)
- **Auth**: JWT with HttpOnly cookies
- **Realtime**: GraphQL Subscriptions (for creating posts)

## 🚀 Getting Started

Follow these steps to run the app locally.

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn
- A running MongoDB instance (local or Atlas)
- MongoDB Compass (optional, GUI for MongoDB)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/virat-successiveTech/Blogging-App.git
   cd realtime-blogging-app
   ```

2. Install Backend Dependencies:

   ```bash
   cd backend
   npm install
   ```

3. Install Frontend Dependencies:

   ```bash
   cd ../frontend
   npm install
   ```

## ⚙️ Configuration (Environment Variables)

### Backend (/backend/.env)

```env
# Server
PORT=4000

# Database
MONGO_URI=mongodb://localhost:27017/blogapp

# Auth
JWT_SECRET=a_very_strong_and_long_secret_key
JWT_EXPIRES_IN=7d

# Security
CORS_ORIGIN=http://localhost:3000
COOKIE_DOMAIN=localhost

# GraphQL
GRAPHQL_PATH=/graphql
WS_PATH=/graphql
```

### Frontend (/frontend/.env)

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_GRAPHQL_URL=ws://localhost:4000/graphql
```

## 🏃 Running the Application

### Backend

```bash
cd backend
npm run dev
```

Server runs on http://localhost:4000

### Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on http://localhost:3000

## ✨ Features

- ✅ User Authentication (JWT + HttpOnly Cookies)
- ✅ Create, Edit, Delete Blog Posts (REST)
- ✅ Add/Delete Comments (REST + Realtime updates via GraphQL)
- ✅ Like/Unlike Posts (REST + Realtime updates via GraphQL)
- ✅ Admin Panel to manage users, posts, and comments
- ✅ Responsive UI with CSS.


