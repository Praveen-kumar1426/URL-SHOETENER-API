# URL Shortener API – Project Requirements

This document outlines the tools, technologies, libraries, and API routes used in the **URL Shortener API Project**.
Ensure that all required tools and dependencies are installed before starting development.

---

# Tech Stack

### Backend

* **Node.js**
* **Express.js**

Used for building RESTful APIs and handling server-side logic.

### Database

* **PostgreSQL**

A relational database used to store user data and shortened URLs.

### ORM

* **Drizzle ORM**

Provides type-safe database queries and schema management.

### Containerization

* **Docker + Docker Compose**

Used to run a local PostgreSQL instance in a containerized environment.

### Authentication

* **JWT (JSON Web Token)**

Used for securing private API routes and verifying user identity.

### Testing Tool

* **Postman**

Used for manual API testing and request validation.

---

# NPM Dependencies

Run the following command to install all required dependencies:

```bash
npm install express drizzle-orm pg jsonwebtoken bcrypt dotenv
```

### Package Description

| Package      | Purpose                                     |
| ------------ | ------------------------------------------- |
| express      | Web framework for building APIs             |
| drizzle-orm  | Type-safe ORM for database queries          |
| pg           | PostgreSQL client for Node.js               |
| jsonwebtoken | Used to create and verify JWT tokens        |
| bcrypt       | Password hashing for secure authentication  |
| dotenv       | Load environment variables from `.env` file |

---

# API Routes

## Authentication Routes

### Register User

**POST** `/signup`

Registers a new user in the system.

**Request Body Example**

```json
{
  "name": "Praveen",
  "email": "praveen@example.com",
  "password": "123456"
}
```

---

### Login User

**POST** `/login`

Authenticates the user and returns a JWT token.

**Response Example**

```json
{
  "token": "jwt_token_here"
}
```

---

# URL Routes

### Create Short URL

**POST** `/shorten`

Creates a shortened URL from a long URL.

Authentication: **Required**

**Request Body Example**

```json
{
  "url": "https://example.com/very-long-url"
}
```

---

### Redirect to Original URL

**GET** `/:shortCode`

Redirects the user to the original URL.

Authentication: **Not Required**

Example

```
http://localhost:8000/abc123
```

---

### Get All URLs of Logged-in User

**GET** `/urls`

Returns all URLs created by the authenticated user.

Authentication: **Required**

---

### Delete Short URL

**DELETE** `/urls/:id`

Deletes a short URL if it belongs to the authenticated user.

Authentication: **Required**

---

# Project Setup Checklist

Before starting the project, ensure you have installed:

* Node.js
* PostgreSQL
* Docker & Docker Compose
* Postman
* Git

---

# Project Goal

The goal of this project is to build a **secure and scalable URL Shortener REST API** with the following features:

* User authentication using JWT
* URL shortening functionality
* URL redirection
* User-specific URL management
* Secure API endpoints
* PostgreSQL database integration
* Type-safe queries using Drizzle ORM

---


