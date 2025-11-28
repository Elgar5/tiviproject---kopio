# Setup Instructions for TiVi Project

## What You Have

I've created a complete authentication system with:
- ✅ User registration and login
- ✅ SQLite database
- ✅ Session management (Remember Me)
- ✅ Password encryption
- ✅ Protected dashboard
- ✅ Responsive design

## What You Need to Install

### Option 1: Install Node.js (Recommended)

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the LTS (Long Term Support) version for Windows
   - Run the installer and follow the steps
   - Check "Automatically install necessary tools" during installation

2. **Verify Installation:**
   Open a new PowerShell window and run:
   ```powershell
   node --version
   npm --version
   ```

3. **Install Project Dependencies:**
   ```powershell
   cd c:\Users\Luka\Desktop\tiviproject
   npm install
   ```

4. **Start the Server:**
   ```powershell
   npm start
   ```

5. **Open in Browser:**
   Go to: http://localhost:3000

### Option 2: Use XAMPP (PHP Alternative)

If you prefer PHP over Node.js, I can create a PHP version:
1. Download XAMPP: https://www.apachefriends.org/
2. Install and start Apache + MySQL
3. Let me know and I'll convert the project to PHP

### Option 3: Simple Client-Side Version (No Backend)

I can create a simplified version using only HTML/JS with localStorage:
- ⚠️ Less secure (passwords stored in browser)
- ⚠️ Data only on your computer
- ✅ Works immediately without installation
- ✅ Good for testing/learning

Let me know which option you prefer!

## Current Project Structure

```
tiviproject/
├── server.js              # Main Node.js server
├── package.json           # Dependencies list
├── .env                   # Configuration
├── database/
│   └── db.js             # Database operations
├── routes/
│   └── auth.js           # Login/register API
├── public/
│   ├── index.html        # Home page
│   ├── login.html        # Login page
│   ├── register.html     # Register page
│   ├── dashboard.html    # Protected dashboard
│   ├── css/
│   │   └── style.css     # All styles
│   └── js/
│       ├── auth.js       # Auth checker
│       ├── login.js      # Login handler
│       ├── register.js   # Register handler
│       └── dashboard.js  # Dashboard logic
└── README.md             # Documentation
```

## After Installation

Once Node.js is installed and running:

1. **Create an Account:**
   - Go to http://localhost:3000
   - Click "Register"
   - Enter username, email, and password

2. **Login:**
   - Use your email and password
   - Check "Remember Me" to stay logged in

3. **Access Dashboard:**
   - After login, you'll see the protected dashboard
   - Your session is saved in the database

## Security Features

- ✅ Passwords are encrypted with bcrypt
- ✅ Secure session cookies
- ✅ SQL injection protection
- ✅ Sessions expire after 7 days (30 with "Remember Me")

## Troubleshooting

**"npm is not recognized":**
- You need to install Node.js first
- After installation, restart PowerShell

**Port already in use:**
- Change PORT in .env file to 3001 or another number

**Can't access localhost:**
- Make sure the server is running (you should see "Server running on http://localhost:3000")
- Try http://127.0.0.1:3000 instead

## Next Steps

Once running, you can:
1. Import WordPress content from the XML file
2. Add more pages and features
3. Customize the design
4. Deploy to a web server

---

**Need help? Let me know which installation option you want to use!**
