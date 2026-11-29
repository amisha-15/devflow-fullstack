# DevFlow – Full-Stack Project Management System

DevFlow is a full-stack project management application designed to help teams organize projects, manage issues, track progress, and collaborate efficiently through a centralized platform.

## 🚀 Features

### Authentication & Security
- User registration and login
- JWT-based authentication
- Password encryption using BCrypt
- Role-based access control (Admin, Manager, Developer)

### Project Management
- Create, view, and update projects
- Manage project members
- Organize project information

### Issue Management
- Create, update, assign, and delete issues
- Track issue status and priority
- Add comments to issues
- Upload and manage issue attachments
- Manage labels and sprints

### Team Collaboration
- Issue comments
- Project file management
- User management
- Activity tracking

### Dashboard & Tracking
- Project and issue overview
- Issue statistics
- Recent activities
- Kanban board
- Sprint tracking

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Java, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, JWT, BCrypt |
| API Documentation | Swagger / OpenAPI |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```mermaid
flowchart TB
    U[User] --> UI[React Frontend]
    UI -->|REST API Requests| API[Spring Boot Backend]
    API --> SEC[Spring Security and JWT]
    SEC --> C[Controller Layer]
    C --> S[Service Layer]
    S --> R[Repository Layer]
    R --> JPA[Spring Data JPA and Hibernate]
    JPA --> DB[(MySQL Database)]
    S --> FS[Local File Storage]
    API --> SW[Swagger API Documentation]
```

## 📁 Project Structure

```text
DevFlow-FullStack/
│
├── DataBase/
│   └── Devflow-database.sql
│
├── devflow-backend/
│   └── devflow-backend/
│       ├── src/
│       ├── pom.xml
│       ├── postman/
│       └── README.md
│
├── devflow-frontend/
│   └── React/
│       ├── public/
│       ├── src/
│       ├── package.json
│       └── vite.config.js
│
├── screenshots/
│   ├── Dashboard1.png
│   ├── Projects.png
│   ├── Issues.png
│   ├── KanbanBoard.png
│   └── Sprint.png
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

Install the following before running the application:

- Java JDK
- MySQL Server
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/amisha-15/devflow-fullstack.git
cd devflow-fullstack
```

### 2. Database Setup

1. Start MySQL Server.
2. Create a database named `devflow_db`.
3. Configure your database username and password.
4. Refer to the SQL file in the `DataBase` folder.

### 3. Backend Setup

Navigate to the backend project:

```bash
cd devflow-backend/devflow-backend
```

Configure the required environment variables:

- `DB_PASSWORD` – MySQL database password
- `JWT_SECRET` – Secret key used for JWT authentication

Run the Spring Boot application on Windows:

```bash
mvnw.cmd spring-boot:run
```

Backend default address:

`http://localhost:8080`

Swagger UI:

`http://localhost:8080/swagger-ui/index.html`

### 4. Frontend Setup

Open another terminal and navigate to the React project:

```bash
cd devflow-frontend/React
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## 🔐 Security

- JWT authentication for protected APIs
- BCrypt password hashing
- Role-based authorization
- Environment variables for sensitive configuration

## 🧪 API Testing

Backend APIs can be tested using Postman.

The Postman collection is available in the backend project's `postman` folder.

## 📸 Application Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard1.png)

### Projects
![Projects](screenshots/Projects.png)

### Issues
![Issues](screenshots/Issues.png)

### Kanban Board
![Kanban Board](screenshots/KanbanBoard.png)

### Sprints
![Sprints](screenshots/Sprint.png)
## 👩‍💻 Author

**Amisha Pawar**

GitHub: [amisha-15](https://github.com/amisha-15)

---

⭐ If you find this project interesting, feel free to explore the repository!


