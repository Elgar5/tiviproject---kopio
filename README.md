# TiVi Project - User Authentication System

This is a complete web application with user authentication, built for the TiVi Sivut project.

## Features

- ✅ User Registration
- ✅ User Login
- ✅ Session Management (Remember Me functionality)
- ✅ Protected Routes (Dashboard)
- ✅ SQLite Database for user storage
- ✅ Password Hashing with bcrypt
- ✅ Responsive Design

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Edit the `.env` file to customize your settings:
- `PORT`: Server port (default: 3000)
- `SESSION_SECRET`: Change this to a secure random string
- `DB_PATH`: Database file location

### 3. Start the Server

For development (with auto-restart):
```bash
npm run dev
```

For production:
```bash
npm start
```

### 4. Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## Project Structure

```
tiviproject/
├── database/
│   └── db.js              # Database operations
├── public/
│   ├── css/
│   │   └── style.css      # Styles
│   ├── js/
│   │   ├── auth.js        # Authentication logic
│   │   ├── login.js       # Login form handler
│   │   ├── register.js    # Registration form handler
│   │   └── dashboard.js   # Dashboard logic
│   ├── index.html         # Home page
│   ├── login.html         # Login page
│   ├── register.html      # Registration page
│   └── dashboard.html     # Protected dashboard
├── routes/
│   └── auth.js            # Authentication routes
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables
└── README.md              # This file
```

## API Endpoints

### Authentication Routes

- **POST** `/api/auth/register` - Register a new user
  - Body: `{ username, email, password }`
  
- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password, rememberMe }`
  
- **POST** `/api/auth/logout` - Logout user
  
- **GET** `/api/auth/check` - Check authentication status

## Database Schema

### Users Table
- `id` - Primary key (auto-increment)
- `username` - Unique username
- `email` - Unique email
- `password` - Hashed password
- `created_at` - Account creation timestamp
- `last_login` - Last login timestamp

## Security Features

- Passwords are hashed using bcrypt
- HTTP-only session cookies
- CSRF protection via session tokens
- Session expiration (7 days default, 30 days with "Remember Me")
- SQL injection protection via parameterized queries

## Next Steps

1. Add email verification
2. Implement password reset functionality
3. Add user profile editing
4. Integrate WordPress content from the XML export
5. Add more protected content areas
6. Deploy to production server

## Troubleshooting

**Port already in use:**
Change the PORT in `.env` file

**Database errors:**
Delete `database.db` file and restart server to recreate it

**Session not persisting:**
Check that cookies are enabled in your browser
