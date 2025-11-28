// Check authentication status on page load
function checkAuth() {
    const currentUser = StorageDB.getCurrentUser();
    const authSection = document.getElementById('authSection');

    if (!authSection) return;

    if (currentUser) {
        authSection.innerHTML = `
            <span class="user-welcome">Welcome, ${currentUser.username}!</span>
            <a href="dashboard.html" class="auth-btn">Dashboard</a>
            <button onclick="logout()" class="auth-btn">Logout</button>
        `;
    } else {
        authSection.innerHTML = `
            <a href="login.html" class="auth-btn">Login</a>
            <a href="register.html" class="auth-btn">Register</a>
        `;
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        StorageDB.clearSession();
        window.location.href = 'index.html';
    }
}

// Run auth check when page loads
document.addEventListener('DOMContentLoaded', checkAuth);
