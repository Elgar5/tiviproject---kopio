document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');

    // Clear previous messages
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
    successMessage.textContent = '';
    successMessage.classList.remove('show');

    try {
        // Find user
        const user = StorageDB.findUserByEmail(email);

        if (!user) {
            errorMessage.textContent = 'Invalid email or password';
            errorMessage.classList.add('show');
            return;
        }

        // Verify password
        if (!StorageDB.verifyPassword(user, password)) {
            errorMessage.textContent = 'Invalid email or password';
            errorMessage.classList.add('show');
            return;
        }

        // Create session
        StorageDB.createSession(user.id, rememberMe);

        // Show success message
        successMessage.textContent = 'Login successful! Redirecting...';
        successMessage.classList.add('show');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);

    } catch (error) {
        console.error('Login error:', error);
        errorMessage.textContent = error.message || 'An error occurred. Please try again.';
        errorMessage.classList.add('show');
    }
});

// Focus on email field when page loads
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('email').focus();
});
