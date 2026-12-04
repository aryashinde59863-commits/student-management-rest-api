# 🎓 Student Management REST API

A lightweight, modular RESTful API built with **Node.js**, **Express.js**, and **SQLite** to perform complete CRUD (Create, Read, Update, Delete) operations on student records.

---

## 🛠️ Tech Stack
* **Runtime Environment:** Node.js
* **Web Framework:** Express.js
* **Database:** SQLite (`sqlite3`)
* **Middleware:** CORS, `express.json()`
* **API Testing:** Postman / VS Code REST Client

---

## 📁 Project Structure
```text
student-management-rest-api/
├── config/
│   └── db.js                 # SQLite database connection & table setup
├── controllers/
│   └── studentController.js  # Business logic for CRUD operations
├── routes/
│   └── studentRoutes.js      # API route definitions
├── .gitignore
├── package.json
├── README.md
└── server.js                 # Express server entry point