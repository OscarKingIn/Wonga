# 🔐 Modern Auth System (Assessment Ready)

This repository contains a premium, full-stack authentication system designed for scalability, security, and a superior user experience. This project specifically addresses all requirements of the Modern Auth System assessment.

## ✅ Assessment Compliance Matrix

| Requirement | Implementation Detail |
| :--- | :--- |
| **Frontend Framework** | React (Vite + TypeScript) |
| **Backend Language** | C# (ASP.NET Core 8) |
| **Database** | PostgreSQL |
| **Containerization** | Docker & Docker Compose |
| **Register Page** | Includes First Name, Last Name, Email, Password |
| **Login Page** | Includes Email and Password |
| **User Details Page** | Displays First Name, Last Name, Email; Protected by Auth |
| **Unit Tests** | Comprehensive xUnit tests in `Backend.Tests/` |
| **Integration Tests** | Included for API verification (Bonus) |
| **Build Script** | `build.sh` and `Makefile` included (Bonus) |
| **Microservice Architecture** | Separate Auth and User services with Nginx Gateway (Bonus) |

## 🏗 Architecture & Tech Stack

This system uses a decoupled **Microservice Architecture**:

1.  **Frontend**: React client with **Vanilla CSS** for a premium look (glassmorphism, fluid animations).
2.  **Auth Service (C#)**: Manages registrations, logins, and JWT issuance.
3.  **User Service (C#)**: Manages user profiles and secure data retrieval.
4.  **Nginx Gateway**: Acts as a reverse proxy/load balancer, routing traffic to the correct service.
5.  **PostgreSQL**: A shared database for persistent storage (orchestrated as a separate container).

## 🚀 How to Run

### Quick Start (Recommended)
If you have Docker installed, simply run the build script:
```bash
chmod +x build.sh
./build.sh
```
This script automates the cleaning, building, and orchestration process.

### Alternative (Makefile)
```bash
make up
```

### Accessing the Application
- **Frontend UI**: [http://localhost:3000](http://localhost:3000)
- **API Gateway**: [http://localhost:5000/api](http://localhost:5000/api)
- **Health Checks**: [http://localhost:5000/health](http://localhost:5000/health)

## 🧪 Running Tests

To execute the test suite (Unit & Integration):
```bash
make test
```

## 🛠 Project Structure
- `backend/`: Auth microservice logic.
- `user-service/`: User profile microservice logic.
- `frontend/`: React single-page application.
- `gateway/`: Nginx configuration files.
- `Backend.Tests/`: xUnit test project.
- `docker-compose.yml`: Full system orchestration.

---
*Developed as part of the Modern Auth System Assessment.*
