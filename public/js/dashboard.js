// Load user information on dashboard
function loadUserInfo() {
    const currentUser = StorageDB.getCurrentUser();
    const userInfoDiv = document.getElementById('userInfo');
    const profileDetails = document.getElementById('profileDetails');
    const activityLog = document.getElementById('activityLog');

    if (!currentUser) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }

    // Display user info
    userInfoDiv.innerHTML = `
        <h3>Your Account Information</h3>
        <p><strong>Username:</strong> ${currentUser.username}</p>
        <p><strong>Email:</strong> ${currentUser.email}</p>
        <p><strong>Member Since:</strong> ${new Date(currentUser.createdAt).toLocaleDateString()}</p>
        ${currentUser.lastLogin ? `<p><strong>Last Login:</strong> ${new Date(currentUser.lastLogin).toLocaleString()}</p>` : ''}
    `;

    // Display profile details in card
    if (profileDetails) {
        profileDetails.innerHTML = `
            <div class="profile-stat">
                <strong>User ID:</strong> ${currentUser.id}
            </div>
            <div class="profile-stat">
                <strong>Account Status:</strong> <span class="status-active">Active</span>
            </div>
        `;
    }

    // Display activity log
    if (activityLog) {
        const session = StorageDB.getCurrentSession();
        activityLog.innerHTML = `
            <div class="activity-item">
                <span class="activity-icon">🔐</span>
                <div class="activity-details">
                    <strong>Current Session</strong>
                    <p>Started: ${new Date(session.createdAt).toLocaleString()}</p>
                    <p>Expires: ${new Date(session.expiresAt).toLocaleString()}</p>
                </div>
            </div>
            <div class="activity-item">
                <span class="activity-icon">✅</span>
                <div class="activity-details">
                    <strong>Account Created</strong>
                    <p>${new Date(currentUser.createdAt).toLocaleString()}</p>
                </div>
            </div>
        `;
    }
}

// Load user info when page loads
document.addEventListener('DOMContentLoaded', loadUserInfo);
