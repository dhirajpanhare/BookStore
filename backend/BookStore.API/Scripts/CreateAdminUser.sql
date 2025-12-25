-- Script to create an admin user
-- Run this after registering a user through the application

-- Option 1: Update existing user to admin
UPDATE Users 
SET RoleId = 1 
WHERE Email = 'admin@bookstore.com';

-- Option 2: Create a new admin user directly
-- Note: Password is 'Admin123!' hashed with BCrypt
-- You should register through the app and then update the role instead
/*
INSERT INTO Users (Email, PasswordHash, FirstName, LastName, RoleId, CreatedAt, IsDeleted)
VALUES (
    'admin@bookstore.com',
    '$2a$11$YourBCryptHashedPasswordHere',
    'Admin',
    'User',
    1,
    GETUTCDATE(),
    0
);
*/

-- Verify admin user
SELECT Id, Email, FirstName, LastName, RoleId, CreatedAt
FROM Users
WHERE RoleId = 1;
