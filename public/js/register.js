document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');

    // Clear previous messages
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
    successMessage.textContent = '';
    successMessage.classList.remove('show');

    // Validation
    if (password.length < 6) {
        errorMessage.textContent = 'Password must be at least 6 characters';
        errorMessage.classList.add('show');
        return;
    }

    if (password !== confirmPassword) {
        errorMessage.textContent = 'Passwords do not match';
        errorMessage.classList.add('show');
        return;
    }

    try {
        // Create user
        const newUser = StorageDB.createUser(username, email, password);

        // Create session (auto-login)
        StorageDB.createSession(newUser.id, false);

        // Show success message
        successMessage.textContent = 'Registration successful! Redirecting...';
        successMessage.classList.add('show');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);

    } catch (error) {
        console.error('Registration error:', error);
        errorMessage.textContent = error.message || 'An error occurred. Please try again.';
        errorMessage.classList.add('show');
    }
});

// Focus on username field when page loads
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('username').focus();
});
