// LocalStorage Database Manager
const StorageDB = {

    // Initialize storage
    init() {
        if (!localStorage.getItem('tivi_users')) {
            localStorage.setItem('tivi_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('tivi_sessions')) {
            localStorage.setItem('tivi_sessions', JSON.stringify([]));
        }
    },

    // Hash password (simple hash for demo - not cryptographically secure)
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return hash.toString(36) + btoa(password).split('').reverse().join('');
    },

    // Get all users
    getUsers() {
        return JSON.parse(localStorage.getItem('tivi_users') || '[]');
    },

    // Save users
    saveUsers(users) {
        localStorage.setItem('tivi_users', JSON.stringify(users));
    },

    // Create new user
    createUser(username, email, password) {
        const users = this.getUsers();

        // Check if email exists
        if (users.find(u => u.email === email)) {
            throw new Error('Email already registered');
        }

        // Check if username exists
        if (users.find(u => u.username === username)) {
            throw new Error('Username already taken');
        }

        const newUser = {
            id: Date.now(),
            username,
            email,
            password: this.hashPassword(password),
            createdAt: new Date().toISOString(),
            lastLogin: null
        };

        users.push(newUser);
        this.saveUsers(users);
        return newUser;
    },

    // Find user by email
    findUserByEmail(email) {
        const users = this.getUsers();
        return users.find(u => u.email === email);
    },

    // Verify password
    verifyPassword(user, password) {
        return user.password === this.hashPassword(password);
    },

    // Update last login
    updateLastLogin(userId) {
        const users = this.getUsers();
        const user = users.find(u => u.id === userId);
        if (user) {
            user.lastLogin = new Date().toISOString();
            this.saveUsers(users);
        }
    },

    // Create session
    createSession(userId, rememberMe = false) {
        const session = {
            userId,
            token: Date.now().toString(36) + Math.random().toString(36).substr(2),
            createdAt: new Date().toISOString(),
            expiresAt: rememberMe
                ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
                : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()   // 7 days
        };

        localStorage.setItem('tivi_current_session', JSON.stringify(session));
        this.updateLastLogin(userId);
        return session;
    },

    // Get current session
    getCurrentSession() {
        const session = localStorage.getItem('tivi_current_session');
        if (!session) return null;

        const sessionData = JSON.parse(session);

        // Check if session expired
        if (new Date(sessionData.expiresAt) < new Date()) {
            this.clearSession();
            return null;
        }

        return sessionData;
    },

    // Get current user
    getCurrentUser() {
        const session = this.getCurrentSession();
        if (!session) return null;

        const users = this.getUsers();
        return users.find(u => u.id === session.userId);
    },

    // Clear session (logout)
    clearSession() {
        localStorage.removeItem('tivi_current_session');
    },

    // Get user by ID
    getUserById(userId) {
        const users = this.getUsers();
        return users.find(u => u.id === userId);
    }
};

// Initialize storage on load
StorageDB.init();
