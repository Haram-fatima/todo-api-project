✅ Todo App — DevOps Powered 🚀

A modern Todo Management Application built with Node.js + MongoDB, designed and implemented using real-world DevOps practices.

✨ This project is not just a CRUD app — it’s a DevOps-ready, containerized, CI-friendly application.

🌟 What Makes This Project Special?

✔ Clean & modern UI
✔ Backend + Database integration
✔ Dockerized environment
✔ CI pipeline ready
✔ Production-style project structure
✔ Perfect for DevOps & Backend portfolios

🎯 Built to simulate how real applications are developed, tested, and deployed in industry.

🖼️ Application Preview

👀 Here’s how the Todo App looks:

💡 Features shown in UI:

Add new todos

Priority levels (Low / Medium / High)

Categories

Task status tracking

Clean dashboard layout

🧩 Features Breakdown
📝 Todo Management

Create new todos

View all tasks

Update & delete tasks

Priority-based organization

⚙ Backend API

RESTful API using Express.js

Proper error handling middleware

Environment-based configuration

🗄 Database

MongoDB (Local & Atlas supported)

Separate test database

Clean schema design

🐳 DevOps & CI

Docker & Docker Compose support

Environment isolation

CI-friendly test execution

Ready for GitHub Actions / Jenkins

🛠 Tech Stack
Frontend

HTML

CSS

JavaScript

Backend

Node.js

Express.js

Database

MongoDB

DevOps Tools

Docker

Docker Compose

Git & GitHub

CI Pipelines GitHub Actions 

Jest & Supertest (Testing)

📁 Project Structure (Production Style)
todo-api-project/
│
├── src/                # Application source
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── middleware/
│
├── config/             # DB & config files
│   └── database.js
│
├── public/             # Frontend
│   └── index.html
│
├── tests/              # API tests
│   └── todo.test.js
│
├── Dockerfile
├── docker-compose.yml
├── .env
├── package.json
└── README.md

⚙ Environment Configuration

Create a .env file:

PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/todo


🧪 For testing:

MONGODB_URI_TEST=mongodb://localhost:27017/todo-test

🐳 Run with Docker (Recommended)
docker-compose up --build


📍 App runs at:

http://localhost:3000


🔥 Docker ensures same behavior on every system — DevOps win.

▶ Run Locally (Without Docker)
npm install
npm run dev

🧪 Run Automated Tests
npm test


✔ Uses Jest + Supertest
✔ CI-friendly
✔ Separate test database

<img width="1501" height="787" alt="image" src="https://github.com/user-attachments/assets/23d7e5a4-b2e9-469b-8d28-70b3514640e1" />



📌 This flow mirrors real-world DevOps pipelines.

🎯 Learning Outcomes

This project helped me practice:

Backend API design

Database integration

Environment-based configs

Dockerization

CI pipeline basics

Debugging real production-like issues

👩‍💻 Author

Developer: Haram Fatima
Focus: DevOps & Backend Engineering
