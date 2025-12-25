# 🚀 Quick Setup Guide

## Step-by-Step Setup Instructions

### 1️⃣ Backend Setup (5 minutes)

Open a terminal in the project root:

```bash
# Navigate to backend
cd backend/BookStore.API

# Restore NuGet packages
dotnet restore

# Create database migration
dotnet ef migrations add InitialCreate

# Apply migration and create database
dotnet ef database update

# Run the API
dotnet run
```

✅ Backend should now be running at `http://localhost:5000`
✅ Open Swagger at `http://localhost:5000/swagger` to test APIs

### 2️⃣ Frontend Setup (3 minutes)

Open a **new terminal** in the project root:

```bash
# Navigate to frontend
cd frontend/bookstore-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend should now be running at `http://localhost:3000`

### 3️⃣ Test the Application

1. **Open browser**: Navigate to `http://localhost:3000`
2. **Register**: Create a new user account
3. **Browse books**: View the seeded book catalog
4. **Add to cart**: Add books to your shopping cart
5. **Place order**: Complete the checkout process

### 4️⃣ Create Admin User (Optional)

To access admin features:

1. Register a regular user through the app
2. Open SQL Server Management Studio or Azure Data Studio
3. Connect to your database: `BookStoreDB`
4. Run this query (replace email with your registered email):

```sql
UPDATE Users 
SET RoleId = 1 
WHERE Email = 'your-email@example.com'
```

5. Logout and login again
6. You should now see the "Admin" link in the navbar

### 5️⃣ Troubleshooting

**Backend Issues:**
- Ensure SQL Server is running
- Check connection string in `appsettings.json`
- Verify .NET 8 SDK is installed: `dotnet --version`

**Frontend Issues:**
- Ensure Node.js 18+ is installed: `node --version`
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and run `npm install` again

**Database Issues:**
- If migration fails, delete the database and try again
- Ensure SQL Server LocalDB is installed
- Try using SQL Server Express instead

### 6️⃣ Default Credentials

**Admin User** (after manual role update):
- Email: your-registered-email
- Password: your-password

**Test the following features:**
- ✅ User registration and login
- ✅ Browse books with search and filters
- ✅ Add books to cart
- ✅ Place orders
- ✅ View order history
- ✅ Admin: Manage books, categories, authors

## 📊 Seeded Data

The database comes with:
- 5 sample books
- 5 categories (Fiction, Non-Fiction, Science, Biography, Technology)
- 5 authors
- 2 roles (Admin, User)

## 🎯 Next Steps

1. Explore the API with Swagger
2. Test all CRUD operations as admin
3. Place multiple orders as a user
4. Review the code structure
5. Customize for your needs
