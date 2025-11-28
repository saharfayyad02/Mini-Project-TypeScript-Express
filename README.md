# Training Platform Modular Backend System

A scalable and modular backend system built with TypeScript, Node.js, Express and NestJS-style architecture, designed to power an online training platform with role-based access, course/user management, and clean architecture best practices.

## 🚀 Features

- Modular architecture with distinct feature modules (Admin, Coach, Student)  
- Role-based permissions (Admin, Coach, Student) and JWT authentication  
- Generic Repository Pattern for data access abstraction  
- Integrated with both MySQL (via Prisma ORM) and MongoDB (via Mongoose)  
- DTO validation using Zod to ensure data integrity and structure  
- Structured error handling via global middleware and pipeline  
- Full testing suite: unit and integration tests written with Jest & Supertest  
- RESTful API endpoints for user registration, role assignment, course creation/enrollment, coach & student functionalities  
- Clean architecture principles: separation of concerns, modular layers, consistent coding standards  

## 🛠️ Tech Stack

- **Language:** TypeScript  
- **Backend Framework:** Node.js + Express (or NestJS architecture style)  
- **ORM/Data Layer:** Prisma ORM (for MySQL) and Mongoose (for MongoDB)  
- **Validation:** Zod  
- **Authentication & Authorization:** JSON Web Tokens (JWT), Role-Based Access Control (RBAC)  
- **Testing:** Jest (unit tests) + Supertest (integration tests)  
- **Databases:** MySQL (relational) + MongoDB (NoSQL)  
- **Development Tools:** Git, VS Code, Node.js  
- **Architecture & Patterns:** Clean Architecture, Generic Repository Pattern, DTOs, Service-Controller-Repository layers  


## 🔧 Setup & Installation  
bash
# Clone the repository  
git clone https://github.com/saharfayyad02/Training-Platform-Modular-Backend-System.git  
cd Training-Platform-Modular-Backend-System

# Install dependencies  
npm install

# Configure environment variables  
cp .env.example .env  
# Provide MySQL & MongoDB connection strings, JWT secret, port, etc.

# Run in development mode  
npm run dev

# Run tests  
- npm run test        # unit tests  

# ✅ Usage

- Admin users register and assign roles; Coaches can create/manage courses; Students can enroll and access courses.

- Authentication via JWT; Role-based access ensures users only access permitted operations.

- The modular architecture allows extending with new modules (e.g., assessments, certifications) by following the folder-pattern.

- Use Postman or Swagger (if integrated) to call endpoints with proper authentication.

# 🔍 Why this project?

This project demonstrates:

- End-to-end backend development expertise including API design, data modeling, role management, and testing.

- Ability to integrate SQL and NoSQL databases in a unified system.

- Adherence to backend best-practices: clean architecture, modularity, repository pattern, DTO validation, and comprehensive testing.

📄 License

MIT License – you’re free to use, modify and extend this project.

