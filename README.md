# ✅ Todo App — DevOps Powered 🚀

A modern **Todo Management Application** built with **Node.js + MongoDB**, designed and implemented using **real-world DevOps practices**.

✨ This project is not just a CRUD app — it’s a **DevOps-ready, containerized, CI-friendly application** built with a production mindset.

---

## 🌟 What Makes This Project Special?

- ✔ Clean & modern UI  
- ✔ Backend + Database integration  
- ✔ Dockerized environment  
- ✔ CI pipeline ready  
- ✔ Production-style project structure  
- ✔ Ideal for DevOps & Backend portfolios  

🎯 Built to simulate how real applications are developed, tested, and deployed in industry.

---

## 🖼️ Application Preview

👀 **Here’s how the Todo App looks:**
<img width="1511" height="790" alt="image" src="https://github.com/user-attachments/assets/529d1636-a70c-4378-9d9b-1a5a5fd3861a" />

# 💡 UI Features

- Add new todos  
- Priority levels (Low / Medium / High)  
- Categories  
- Task status tracking  
- Clean dashboard layout  


## 🧩 Features Breakdown

### 📝 Todo Management
- Create new todos  
- View all tasks  
- Update & delete tasks  
- Priority-based organization  

### ⚙ Backend API
- RESTful API using Express.js  
- Centralized error-handling middleware  
- Environment-based configuration  

### 🗄 Database
- MongoDB (Local & Atlas supported)  
- Separate database for testing  
- Clean & scalable schema design  

### 🐳 DevOps & CI
- Docker & Docker Compose support  
- Environment isolation  
- CI-friendly automated tests  
- Ready for GitHub Actions  

---

## 🛠 Tech Stack

### Frontend
- HTML  
- CSS  
- JavaScript  

### Backend
- Node.js  
- Express.js  

### Database
- MongoDB  

### DevOps & Testing
- Docker  
- Docker Compose  
- Git & GitHub  
- CI Pipelines (GitHub Actions)  
- Jest & Supertest  

---

## 📁 Project Structure (Production Style)

```bash
todo-api-project/
│
├── src/
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── middleware/
│
├── config/
│   └── database.js
│
├── public/
│   └── index.html
│
├── tests/
│   └── todo.test.js
│
├── Dockerfile
├── docker-compose.yml
├── .env
├── package.json
└── README.md

## ⚙ Environment Configuration

Create a `.env` file:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/todo
🧪 Testing Environment
env
Copy code
MONGODB_URI_TEST=mongodb://localhost:27017/todo-test
🐳 Run with Docker (Recommended)

docker-compose up --build
📍 Application will be available at:

http://localhost:3000
▶ Run Locally (Without Docker)
bash
Copy code
npm install
npm run dev
🧪 Run Automated Tests

npm test
✔ Jest + Supertest

✔ CI-friendly

✔ Separate test database

🎯 Learning Outcomes
This project helped me practice:

Backend API design

Database integration

Environment-based configuration

Dockerization

CI pipeline fundamentals

Debugging production-like issues

👩‍💻 Author
Haram Fatima
DevOps Engineer

