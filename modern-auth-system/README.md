# Modern Full-Stack Auth System

A premium, production-ready authentication system featuring a **Microservice Architecture**, **Vanilla CSS UI**, and **Docker Orchestration**.

## 🚀 Overview

This project implements a secure login and registration flow using modern best practices. It is divided into several microservices to ensure scalability and maintainability.

### Key Features
- **Microservice Architecture**: Decoupled Auth and User services.
- **API Gateway**: Nginx-based routing for unified API access.
- **Premium UI**: Rebuilt with **Vanilla CSS** (Inter font, glassmorphism, fluid animations).
- **Secure Auth**: BCrypt hashing and JWT Bearer authentication.
- **Containerized**: Fully orchestrated via Docker Compose with health checks.
- **Automated Tests**: Comprehensive xUnit tests (Moq + InMemory).

## 🏗 Architecture

```mermaid
graph TD
    Client[React Frontend :3000] --> Gateway[Nginx Gateway :5000]
    Gateway --> AuthSvc[Auth Service :8080]
    Gateway --> UserSvc[User Service :8080]
    AuthSvc --> DB[(PostgreSQL :5432)]
    UserSvc --> DB
```

- **Frontend**: React (Vite, TypeScript, Vanilla CSS).
- **AuthService**: C# ASP.NET Core (Registration & JWT Issuer).
- **UserService**: C# ASP.NET Core (User profiles and details).
- **Gateway**: Nginx Reverse Proxy.
- **Database**: PostgreSQL.

## 🛠 Project Structure

- `backend/`: AuthService logic and EF Core configuration.
- `user-service/`: UserService logic.
- `frontend/`: React single-page application.
- `gateway/`: Gateway Nginx configuration.
- `Backend.Tests/`: xUnit unit and integration tests.
- `docker-compose.yml`: System orchestration.
- `build.sh` & `Makefile`: Automation scripts.

## 🚦 Getting Started

### Prerequisites
- Docker & Docker Compose
- .NET 8 SDK (for local testing)
- Node.js 20+ (for local frontend dev)

### One-Command Setup
Run the build script to clean, test, and deploy:
```bash
chmod +x build.sh
./build.sh
```
Or use the Makefile:
```bash
make up
```

### Accessing the Application
- **Web UI**: [http://localhost:3000](http://localhost:3000)
- **API Gateway**: [http://localhost:5000/api](http://localhost:5000/api)
- **Auth Service (Direct)**: [http://localhost:5001/swagger](http://localhost:5001/swagger)

## 🧪 Testing

Run the backend test suite:
```bash
make test
```

## 🔐 Security Features
- **Password Protection**: BCrypt with salt rounds.
- **Stateless Auth**: JWT tokens with 7-day expiration.
- **Normalized Emails**: Lowercase email handling for uniqueness.
- **Input Validation**: Strict Data Annotation validation on all DTOs.
- **Error Handling**: Masked internal errors via global exception middleware.

## 🎨 Design Aesthetic
The frontend has been meticulously crafted with **Vanilla CSS** to achieve a premium "Glassmorphism" look:
- **HSL-based Color Palettes**: Tailored slate and blue scales.
- **Backdrop Blur**: Real-time glass reflections.
- **Micro-animations**: Powered by Framer Motion.
- **Typography**: Inter (Google Fonts) system-wide.
