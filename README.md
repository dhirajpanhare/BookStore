# 📚 Online Bookstore - Full-Stack Application

A production-ready Online Bookstore application built with **ASP.NET Core Web API** and **React TypeScript**, following clean architecture principles and industry best practices.

## 🛠️ Tech Stack

### Backend
- **ASP.NET Core 8.0** - Web API
- **Entity Framework Core** - ORM
- **SQL Server** - Database
- **JWT Authentication** - Security
- **BCrypt** - Password hashing
- **Swagger** - API documentation

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Vite** - Build tool

## 📁 Project Structure

```
bookstore/
├── backend/
│   └── BookStore.API/
│       ├── Controllers/      # API endpoints
│       ├── Services/         # Business logic
│       ├── Repositories/     # Data access
│       ├── Models/           # Entity models
│       ├── DTOs/             # Data transfer objects
│       ├── Data/             # DbContext & migrations
│       └── Middleware/       # Exception handling
└── frontend/
    └── bookstore-frontend/
        └── src/
            ├── components/   # Reusable UI components
            ├── pages/        # Page components
            ├── services/     # API services
            ├── hooks/        # Custom React hooks
            └── routes/       # Route configuration
```

## 🗄️ Database Schema

### Tables
- **Users** - User accounts with authentication
- **Roles** - Admin and User roles
- **Books** - Book catalog with details
- **Authors** - Author information
- **Categories** - Book categories
- **Orders** - Customer orders
- **OrderItems** - Order line items

### Relationships
- User → Role (Many-to-One)
- Book → Author (Many-to-One)
- Book → Category (Many-to-One)
- Order → User (Many-to-One)
- Order → OrderItems (One-to-Many)
- OrderItem → Book (Many-to-One)

## 🚀 Setup Instructions

### Prerequisites
- .NET 8 SDK
- Node.js 18+ and npm
- SQL Server (LocalDB or Express)
- Visual Studio 2022 or VS Code

### Backend Setup

1. **Navigate to backend directory**

```bash
cd backend/BookStore.API
```

2. **Update connection string** in `appsettings.json`
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=BookStoreDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

3. **Install dependencies and create database**
```bash
dotnet restore
dotnet ef migrations add InitialCreate
dotnet ef database update
```

4. **Run the API**
```bash
dotnet run
```

The API will be available at `http://localhost:5000`
Swagger documentation: `http://localhost:5000/swagger`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend/bookstore-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Update API URL** in `src/services/api.ts` if needed
```typescript
const API_URL = 'http://localhost:5000/api';
```

4. **Run the development server**
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books
- `GET /api/books` - Get all books (with pagination, search, filter)
- `GET /api/books/{id}` - Get book by ID
- `POST /api/books` - Create book (Admin only)
- `PUT /api/books/{id}` - Update book (Admin only)
- `DELETE /api/books/{id}` - Delete book (Admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/{id}` - Update category (Admin only)
- `DELETE /api/categories/{id}` - Delete category (Admin only)

### Authors
- `GET /api/authors` - Get all authors
- `GET /api/authors/{id}` - Get author by ID
- `POST /api/authors` - Create author (Admin only)
- `PUT /api/authors/{id}` - Update author (Admin only)
- `DELETE /api/authors/{id}` - Delete author (Admin only)

### Orders
- `POST /api/orders` - Create order (Authenticated)
- `GET /api/orders` - Get user orders / all orders (Admin)
- `GET /api/orders/{id}` - Get order by ID (Authenticated)

## 👤 Default Users

After running migrations, you can create an admin user:

**Register as Admin** (manually update RoleId to 1 in database)
- Email: admin@bookstore.com
- Password: Admin123!

**Regular User**
- Register through the application

## ✨ Features

### User Features
- ✅ User registration and login
- ✅ Browse books with pagination
- ✅ Search books by title/description
- ✅ Filter books by category
- ✅ View book details
- ✅ Add books to cart
- ✅ Manage cart (update quantity, remove items)
- ✅ Place orders
- ✅ View order history

### Admin Features
- ✅ Manage books (CRUD)
- ✅ Manage categories (CRUD)
- ✅ Manage authors (CRUD)
- ✅ View all orders

### Technical Features
- ✅ Clean Architecture / Layered Architecture
- ✅ Repository Pattern
- ✅ Dependency Injection
- ✅ JWT Authentication
- ✅ Role-based Authorization
- ✅ Global Exception Handling
- ✅ Data Validation
- ✅ Soft Delete
- ✅ EF Core Migrations
- ✅ Responsive UI
- ✅ Protected Routes
- ✅ Toast Notifications

## 🎨 Frontend Pages

1. **Books Page** - Browse and search books
2. **Book Detail Page** - View book details
3. **Login/Register** - Authentication
4. **Cart Page** - Shopping cart management
5. **Checkout Page** - Order placement
6. **Orders Page** - Order history
7. **Admin Dashboard** - Admin panel
8. **Admin Books** - Manage books
9. **Admin Categories** - Manage categories
10. **Admin Authors** - Manage authors

## 🔐 Security

- Passwords hashed with BCrypt
- JWT token-based authentication
- Role-based authorization (Admin, User)
- Protected API endpoints
- CORS configuration
- Input validation

## 📦 Build for Production

### Backend
```bash
cd backend/BookStore.API
dotnet publish -c Release -o ./publish
```

### Frontend
```bash
cd frontend/bookstore-frontend
npm run build
```
