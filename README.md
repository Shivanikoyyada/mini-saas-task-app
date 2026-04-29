# 🚀 Mini SaaS Task App

A full-stack **Task Management Application** built using the **MERN-like stack (React + Node.js + Express + PostgreSQL)** with authentication and CRUD operations.

---

## 📌 Features

* 🔐 User Authentication (Signup & Login using JWT)
* ✅ Create, Read, Update, Delete Tasks
* 🔄 Task Status Toggle (Pending / Completed)
* 🗑️ Delete Tasks
* 🧑‍💻 User-specific tasks (secured APIs)
* 🌐 RESTful API integration
* 🎨 Responsive UI with Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* React Router DOM
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* Sequelize ORM
* PostgreSQL
* JWT Authentication
* bcrypt (Password hashing)

---

## 📁 Project Structure

```
Mini-SaaS-Task-App/
│
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── .env
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── index.css
    └── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/Shivanikoyyada/mini-saas-task-app.git
cd mini-saas-task-app
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=5000
DB_NAME=your_db_name
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=your_secret_key
```

Run backend:

```
npm start
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🔑 API Endpoints

### Auth

* `POST /api/auth/signup`
* `POST /api/auth/login`

### Tasks (Protected)

* `GET /api/tasks`
* `POST /api/tasks`
* `PUT /api/tasks/:id`
* `DELETE /api/tasks/:id`

---

## 🔐 Authentication Flow

1. User logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token sent in headers:

```
Authorization: Bearer <token>
```
