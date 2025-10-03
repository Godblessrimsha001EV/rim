# Admin Panel Setup Guide

## Overview
The admin panel now includes a complete authentication system with login and registration functionality.

## Features Implemented

### 1. **Authentication System**
- ✅ Login page with username/password authentication
- ✅ Registration page for creating admin accounts
- ✅ Secure password handling with ASP.NET Identity
- ✅ Session management with "Remember Me" functionality
- ✅ Account lockout after failed login attempts

### 2. **Protected Routes**
- All admin controllers (`HomeController`, `TaxServicesController`) are now protected with `[Authorize]` attribute
- Unauthorized users are automatically redirected to the login page

### 3. **User Interface**
- Beautiful gradient login/register pages with modern design
- User dropdown menu in navbar showing logged-in username
- Logout functionality accessible from the navbar

## Setup Instructions

### 1. **Database Migration**
Before running the application, ensure your database is set up with Identity tables:

```bash
# Navigate to the TaxCalculator project directory
cd taxcalculator.com.pk-main/TaxCalculator

# Create a new migration for Identity
dotnet ef migrations add AddIdentity

# Update the database
dotnet ef database update
```

### 2. **Configure Connection String**
Make sure your connection string is properly configured in `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "db": "Your_Connection_String_Here"
  }
}
```

### 3. **Run the Application**
```bash
# Navigate to TaxCalculator.Admin
cd taxcalculator.com.pk-main/TaxCalculator.Admin

# Run the application
dotnet run
```

## Usage

### First Time Setup

1. **Start the application** and navigate to: `https://localhost:[port]/Auth/Register`
2. **Create the first admin account** with:
   - Username
   - Email
   - Password (minimum 8 characters)
3. **Login** at: `https://localhost:[port]/Auth/Login`

### Daily Use

1. **Login** with your credentials
2. Access protected admin features:
   - Home Dashboard: `/Home/Index`
   - Tax Services Management: `/TaxServices/Index`
3. **Logout** using the dropdown menu in the top-right corner

## Security Features

- ✅ Passwords are hashed and salted
- ✅ Account lockout after 5 failed login attempts (5 minutes)
- ✅ Secure cookie-based authentication
- ✅ HTTPS recommended for production
- ✅ Anti-forgery token protection on forms
- ✅ Session timeout after 24 hours

## Routes

| Route | Description |
|-------|-------------|
| `/Auth/Login` | Admin login page |
| `/Auth/Register` | Admin registration page |
| `/Auth/Logout` | Logout (POST only) |
| `/Home/Index` | Admin dashboard (protected) |
| `/TaxServices/*` | Tax services management (protected) |

## Password Requirements

- Minimum 8 characters
- No special character requirements (configurable in `Program.cs`)

## Troubleshooting

### "Unable to resolve service for type 'Microsoft.AspNetCore.Identity.SignInManager'"
- Ensure you've run database migrations
- Check that `AddIdentity` is configured in `Program.cs`

### "Login path not found"
- Verify the Auth controller and views are in the correct folders
- Check that the login path in `Program.cs` matches: `options.LoginPath = "/Auth/Login"`

### Can't login after registration
- Verify the database connection
- Check that Identity tables were created in the database
- Look at the application logs for detailed error messages

## Customization

### Change Password Requirements
Edit `Program.cs` (lines 23-42):
```csharp
options.Password.RequireDigit = true;
options.Password.RequireLowercase = true;
options.Password.RequireNonAlphanumeric = true;
options.Password.RequireUppercase = true;
options.Password.RequiredLength = 12;
```

### Change Session Timeout
Edit `Program.cs` (line 50):
```csharp
options.ExpireTimeSpan = TimeSpan.FromHours(8); // Change from 24 to 8 hours
```

## Next Steps (Optional Enhancements)

1. Add role-based authorization (Admin, SuperAdmin, etc.)
2. Implement password reset functionality
3. Add two-factor authentication (2FA)
4. Create an admin user management interface
5. Add activity logging and audit trails



