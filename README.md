# Full Stack Blog Application
A full-stack blog application built using the MERN stack with JWT authentication and role-based authorization.

## Features

- User Registration & Login (JWT Authentication)
- Create, Read, Update, Delete blog posts
- Protected routes for authenticated users
- Ownership-based authorization (only author can edit/delete)
- Public blog feed
- Clean and responsive UI

---

## 🛠 Tech Stack

### Frontend
- React
- React Router
- Vite
- Custom CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

---

## 📂 Project Structure

FullStackBlogPage/
│
├── server/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── server.js
│
├── client/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── context/
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── index.html
│
└── README.md




## ⚙️ Setup Instructions


## Backend Setup


```bash
cd server
npm install
npm run dev

```
## Frontend Setup

```bash
cd client
npm install
npm run dev
```

## 🔐 Authentication & Authorization

JWT is used for user authentication

Token is stored in localStorage

Protected routes prevent unauthorized access

Backend validates post ownership for update and delete operations

## 📝 Application Flow

Home page displays all public blog posts

Users can view posts without logging in

Logged-in users can create new blog posts

Only the post creator can edit or delete their posts

“My Posts” page displays posts created by the logged-in user

## 👤 Author
Shivang Dubey