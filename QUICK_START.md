# TiVi Project - Browser-Only Version

## ✅ Ready to Use! No Installation Required!

This is a **client-side authentication system** that works directly in your browser without any server or installation.

## 🚀 How to Start

### Option 1: Double-Click to Open
1. Navigate to: `c:\Users\Luka\Desktop\tiviproject\public\`
2. Double-click `index.html`
3. Done! The website opens in your browser.

### Option 2: Open with Browser
1. Right-click `public\index.html`
2. Select "Open with" > Your preferred browser (Chrome, Edge, Firefox)

## 📱 How to Use

### 1. Create an Account
- Click **"Register"** button
- Enter your username, email, and password
- Click **"Register"**
- You'll be automatically logged in!

### 2. Login
- Click **"Login"** button  
- Enter your email and password
- Check **"Remember me"** to stay logged in for 30 days
- Click **"Login"**

### 3. Access Dashboard
- After login, you'll see your personalized dashboard
- View your profile information
- Access protected content

### 4. Logout
- Click **"Logout"** button in the header
- Your session will be cleared

## 💾 How It Works

### Data Storage
- All user data is stored in your browser's **localStorage**
- Your data stays on **your computer only**
- Data persists even after closing the browser
- Works offline once loaded

### Security Features
- ✅ Passwords are hashed before storage
- ✅ Session management with expiration
- ✅ "Remember Me" functionality (30 days vs 7 days)
- ✅ Protected routes (dashboard requires login)
- ⚠️ Note: This is client-side only, not suitable for production

## 📁 Files Overview

```
public/
├── index.html          # Home page
├── login.html          # Login page
├── register.html       # Registration page
├── dashboard.html      # Protected dashboard
├── css/
│   └── style.css      # All styling
└── js/
    ├── storage.js     # Database management (localStorage)
    ├── auth.js        # Authentication checker
    ├── login.js       # Login logic
    ├── register.js    # Registration logic
    └── dashboard.js   # Dashboard logic
```

## 🔧 Testing the System

Try creating multiple accounts:
1. Register as `user1@example.com`
2. Logout
3. Register as `user2@example.com`
4. Login/logout to test session management
5. Close browser and reopen to test "Remember Me"

## 🎯 Features

✅ **User Registration** - Create new accounts
✅ **User Login** - Secure authentication
✅ **Remember Me** - Extended session (30 days)
✅ **Protected Routes** - Dashboard only for logged-in users
✅ **Session Management** - Auto-logout after expiration
✅ **Persistent Storage** - Data saved across browser sessions
✅ **Responsive Design** - Works on mobile and desktop
✅ **No Server Required** - Pure client-side application

## 🔍 View Stored Data

To see your stored data (for debugging):
1. Open the website
2. Press **F12** to open Developer Tools
3. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
4. Click **Local Storage** > Your URL
5. You'll see:
   - `tivi_users` - All registered users
   - `tivi_current_session` - Current login session

## ⚠️ Important Notes

### Advantages
- ✅ Works immediately without installation
- ✅ No server setup needed
- ✅ Perfect for learning and testing
- ✅ Completely free to run

### Limitations
- ⚠️ Data only stored on your computer
- ⚠️ Not suitable for production/real websites
- ⚠️ Can't share data between computers
- ⚠️ Clearing browser data deletes all accounts
- ⚠️ Less secure than server-based authentication

## 🚀 Upgrade Path

When you're ready to deploy this properly:
1. Install Node.js (I already created the server version)
2. Run `npm install` and `npm start`
3. Get proper database (SQLite/MySQL/PostgreSQL)
4. Deploy to a web hosting service

## 💡 Tips

- **Bookmark the page** for easy access
- **Don't clear browser data** or you'll lose accounts
- **Create a test account** to explore features
- **Check "Remember Me"** to stay logged in longer

## 🎉 You're All Set!

Just open `public\index.html` in your browser and start using your TiVi authentication system!

Need help? The system shows helpful error messages if something goes wrong.
