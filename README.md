# DevFlow – Full-Stack Project Management System

DevFlow is a full-stack project management application that helps teams organize projects, manage issues, track progress, and collaborate through a centralized platform.

## Features

- User registration and login
- JWT authentication and BCrypt password encryption
- Role-based access control (Admin, Manager, Developer)
- Project creation and management
- Issue creation, assignment, and tracking
- Issue comments and attachments
- Project file management
- Labels and sprint management
- Kanban board
- Dashboard with issue statistics
- Recent activity tracking

## Tech Stack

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

## Project Structure

```text
DevFlow-FullStack/
├── DataBase/
│   └── Devflow-database.sql
├── devflow-backend/
│   └── devflow-backend/
│       ├── src/
│       ├── pom.xml
│       └── README.md
├── devflow-frontend/
│   └── React/
│       ├── src/
│       ├── public/
│       └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Java JDK
- MySQL Server
- Node.js and npm
- Git

### 1. Clone Repository

```bash
git clone https://github.com/amisha-15/devflow-fullstack.git
cd devflow-fullstack
```

### 2. Database Setup

- Start MySQL Server.
- Create a database named `devflow_db`.
- Configure database credentials using environment variables.
- Refer to `DataBase/Devflow-database.sql`.

### 3. Backend Setup

Open a terminal in:

```text
devflow-backend/devflow-backend
```

Configure these environment variables:

- `DB_PASSWORD` – MySQL database password
- `JWT_SECRET` – JWT signing secret

Run the backend on Windows:

```bash
mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

Swagger UI: `http://localhost:8080/swagger-ui/index.html`

### 4. Frontend Setup

Open another terminal in:

```text
devflow-frontend/React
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

## API Testing

Use Postman to test the backend REST APIs.

The Postman collection is available in the backend project's `postman` folder.

## Author

**Amisha Pawar**

GitHub: https://github.com/amisha-15

---

If you find this project interesting, feel free to explore the repository!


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