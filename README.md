# 🚀 CollabFlow - Collaborative Project Management Platform

CollabFlow is a modern full-stack project management platform inspired by Trello and Asana. It helps teams create workspaces, manage projects, track tasks, and collaborate efficiently through an intuitive dashboard and Kanban board interface.

---

## ✨ Features

### 🔐 Authentication
- User Registration & Login
- JWT Authentication
- Protected Routes
- Session Management

### 👥 Workspace Management
- Create Multiple Workspaces
- Manage Team Members
- Organize Projects by Workspace

### 📁 Project Management
- Create, Edit & Delete Projects
- Project Dashboard
- Project Statistics

### ✅ Task Management
- Create, Update & Delete Tasks
- Task Priorities (Low, Medium, High)
- Due Dates
- Task Assignment
- Drag & Drop Kanban Board

### 🤝 Collaboration
- Activity Feed
- Task Comments
- Notifications
- Team Dashboard

---

# 🛠️ Tech Stack

## Frontend
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- React Router

## Backend
- Node.js
- Express.js

## Database
- Local JSON Persistence
- MongoDB Atlas Ready Architecture

## Authentication
- JWT (JSON Web Tokens)
- bcrypt Password Hashing

---

# 🏗️ System Architecture

```text
Frontend (React)
        ↓
REST APIs (Express.js)
        ↓
Storage Layer (JSON / MongoDB Ready)
```

---

# 📂 Folder Structure

```text
collabflow/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── store/
│   ├── services/
│   └── types/
│
├── data/
├── public/
├── package.json
└── README.md
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/Harshittiwari-27/collabflow-project-management-tool.git
cd collabflow-project-management-tool
```

## Install Dependencies

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory.

```env
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=3000
```

## Run the Application

```bash
npm run dev
```

Application will run on:

```text
http://localhost:3000
```

---

# 📸 Screenshots

## Dashboard
![alt text](image.png)

## Project Board
![alt text](image-1.png)

## Task Management
![alt text](image-2.png)

## Workspace Overview
(Add Screenshot Here)

---

# 🎯 Future Enhancements

- MongoDB Atlas Migration
- Real-time Collaboration using Socket.io
- File Attachments
- Team Invitations
- Role-Based Access Control
- Email Notifications
- Analytics Dashboard
- Calendar Integration
- Dark Mode

---

# 📚 Learning Outcomes

This project helped in gaining practical experience with:

- Full Stack Development
- REST API Design
- Authentication & Authorization
- State Management
- Project Architecture
- Team Collaboration Systems
- Responsive UI Development

---

# 💼 Resume Description

**CollabFlow – Collaborative Project Management Platform**

- Developed a full-stack project management platform inspired by Trello and Asana using React, Node.js, and Express.js.
- Implemented workspace management, project dashboards, task tracking, notifications, and activity feeds.
- Built JWT-based authentication and designed a scalable architecture ready for MongoDB Atlas integration.
- Created responsive and interactive UI with Kanban boards and team collaboration features.

---

# 👨‍💻 Author

**Harshit Tiwari**

- GitHub: https://github.com/Harshittiwari-27

---

⭐ If you found this project useful, consider giving it a star!