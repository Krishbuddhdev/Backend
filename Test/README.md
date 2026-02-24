# Support Ticket System API

A robust backend API for a Support Ticket Management System built with Node.js, Express, and MongoDB. This system handles user authentication, role-based access control, ticket lifecycle management, and commenting.

## 🚀 Features

- **Authentication**: JWT-based authentication with cookies.
- **Role-Based Access Control**: Different permissions for `MANAGER`, `SUPPORT`, and `USER`.
- **Ticket Management**: Create, assign, update status, and track tickets.
- **Comments**: Add and manage comments on specific tickets with ownership checks.
- **Database**: MongoDB integration using Mongoose.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Security**: Bcryptjs (Password Hashing), JWT (Authorization)
- **Environment**: Dotenv

## 📋 Prerequisites

- Node.js installed
- MongoDB connection string (Atlas or Local)

## ⚙️ Installation & Setup

1. **Clone the repository** (or navigate to the project folder).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add the following:
   ```env
   PORT=3000
   MONGO_URL=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   ```
4. **Run the server**:
   ```bash
   # Production mode
   npm start

   # Development mode (with watch)
   npm run dev
   ```

## 🛣️ API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/auth` | Status message |
| POST   | `/api/auth/login` | Login and receive JWT cookie |

### Users (`/api/users`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET    | `/api/users` | List all users | Yes |
| POST   | `/api/users` | Register a new user | No |

### Tickets (`/api/tickets`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET    | `/api/tickets` | Get tickets based on role | Yes |
| POST   | `/api/tickets` | Create a new ticket | Yes |
| PATCH  | `/api/tickets/:id/assign` | Assign ticket to a user | Yes |
| PATCH  | `/api/tickets/:id/status` | Update ticket status | Yes |
| DELETE | `/api/tickets/:id` | Delete a ticket | Yes |
| POST   | `/api/tickets/:id/comments` | Add comment to ticket | Yes |
| GET    | `/api/tickets/:id/comments` | View comments for ticket | Yes |

### Comments (`/api/comments`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| PATCH  | `/api/comments/:id` | Update own comment | Yes (Owner) |
| DELETE | `/api/comments/:id` | Delete own comment | Yes (Owner) |

## 🧪 Testing with Postman/Insomnia

1. **Register a User**: Send a `POST` to `/api/users` with `name`, `email`, `password`, and `role`.
2. **Login**: Send a `POST` to `/api/auth/login`. The server will return a token and set it in your cookies.
3. **Authorized Requests**: Ensure your testing tool is configured to send cookies back to the server for subsequent requests.

## 🗄️ Database Models
- **Roles**: Defines `MANAGER`, `SUPPORT`, and `USER`.
- **Users**: Extended user profile with role references.
- **Tickets**: Stores ticket details, status, and assignment.
- **Comments**: Threaded comments linked to tickets and users.
- **Status (Logs)**: Tracks history of ticket status changes, who changed it, and when.
