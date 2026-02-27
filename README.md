# 🔐 Modern Auth System

Welcome! This repository houses a premium, full-stack authentication system built with a modern microservice architecture. It's designed to be robust, secure, and visually stunning.

## 🌟 What's Inside?

This system isn't just a login page; it's a complete ecosystem designed for scalability:

*   **Beautiful UI**: A high-end frontend built with React and Vanilla CSS, featuring glassmorphism, fluid animations, and a focus on user experience.
*   **Microservices Power**: Two dedicated C# services (Auth and User) handle logic separately, ensuring the system can grow with your needs.
*   **Secure by Design**: We use industry standards like JWT (JSON Web Tokens) for authentication and BCrypt for secure password hashing.
*   **Ready to Deploy**: Everything is containerized with Docker, making it easy to get up and running in any environment.

## 🛠 Tech Stack

We've used a powerful combination of technologies to make this happen:

*   **Frontend**: React (Vite, TypeScript) with pure Vanilla CSS for that custom, premium feel.
*   **Backend**: C# with ASP.NET Core 8.
*   **Database**: PostgreSQL for reliable data storage.
*   **Gateway**: Nginx acts as our traffic controller, routing everything smoothly.
*   **DevOps**: Docker & Docker Compose for orchestration.

## 🚀 How to Run It

Getting the system started is simple! 

### The Easy Way (Docker)

If you have Docker installed, just run:

```bash
# Give execution permission to our build script
chmod +x build.sh

# Run the magic script
./build.sh
```

This script will take care of cleaning, building, and launching all the services for you.

### Using the Makefile

Alternatively, you can use the provided Makefile:

```bash
make up
```

### Accessing the System

Once it's running, you can find it here:

*   **Website**: [http://localhost:3000](http://localhost:3000)
*   **API Gateway**: [http://localhost:5000/api](http://localhost:5000/api)

---

Enjoy exploring the Modern Auth System! If you have any questions, feel free to reach out.
