## Preview 
![Users & Notes RESTful API Banner](docs/backend-api-banner.jpeg)

## Screenshots & Architecture

### Interactive API Documentation (Swagger UI)
![Swagger UI Endpoints](docs/swagger-endpoints.png)

### Development Environment & Swagger Overview
![VS Code and Swagger UI](docs/vscode-swagger-overview.png)

### Database Schema & Entity Diagram (DBeaver)
![DBeaver Entity Diagram](docs/dbeaver-er-diagram.png)

# Users & Notes RESTful API

A structured and scalable RESTful API for managing users and their associated notes, built with **Node.js**, **Express**, **TypeScript**, **TypeORM**, and **PostgreSQL**, with interactive documentation via **Swagger UI**.

## Key Features

* **Users & Notes Management (CRUD):** Create users, fetch user data along with related notes, and create, retrieve, update, and delete notes.
* **Relational Database Modeling:** Model the relationship between `users` and `notes` tables using TypeORM and PostgreSQL with clear entity relations.
* **Interactive API Documentation:** Explore endpoints, request/response schemas, and test requests directly via Swagger UI.
* **Type Safety & Centralized Error Handling:** Built with TypeScript for maintainable code and a unified error-handling middleware for consistent responses.

## Tech Stack

* **Backend & Language:** Node.js, Express.js, TypeScript
* **Database & ORM:** TypeORM, PostgreSQL, DBeaver
* **API Documentation:** Swagger UI

## Project Structure

```text
Users & Notes RESTful API/
├── src/
│   ├── config/
│   │   └── data-source.ts
│   ├── entities/
│   │   ├── Note.ts
│   │   └── User.ts
│   ├── middlewares/
│   │   └── errorHandler.ts
│   ├── routes/
│   │   ├── note.routes.ts
│   │   └── user.routes.ts
│   └── app.ts
├── package-lock.json
├── package.json
├── tsconfig.json
└── README.md
```

## Local Setup & Running

1. **Clone the repository:**

   ```bash
   git clone <YOUR_REPO_URL>
   cd "Users & Notes RESTful API"
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env` file with your PostgreSQL and server settings (and keep `.env` out of Git).

4. **Start the server:**

   Check the available scripts in `package.json` (such as `npm run dev` or `npm start`) and run the development/production command.
