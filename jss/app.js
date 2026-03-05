// ============================================
// CLEAR PASS KENYA - COMPLETE WORKING VERSION
// Works 100% on GitHub Pages!
// ============================================

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    console.log('Clear Pass Kenya initialized');
    
    // Check if user is already logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        redirectToDashboard(currentUser.userType);
    }
});

// ============================================
// DATABASE (Stored in browser's localStorage)
// ============================================

// Initialize the database if it doesn't exist
function initDatabase() {
    if (!localStorage.getItem('users')) {
        // Create default users
        const defaultUsers = [
            {
                id: '1',
                name: 'John Student',
                email: 'student@demo.com',
                password: 'pass123',
                regNumber: 'CS/2023/001',
                userType: 'student',
                clearanceStatus: {
                    finance: 'cleared',
                    library: 'cleared',
                    sports: 'pending',
                    academics: 'pending'
                }
            },
            {
                id: '2',
                name: 'Admin User',
                email: 'admin@demo.com',
                password: 'pass123',
                userType: 'admin'
            }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    
    if (!localStorage.getItem('clearanceRequests')) {
        localStorage.setItem('clearanceRequests', JSON.stringify([]));
    }
}

// Call it immediately
initDatabase();

// ============================================
// AUTHENTICATION
// ============================================

// Handle Login
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const userType = document.getElementById('loginUserType').value;
    
    // Get users from database
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password && u.userType === userType);
    
    if (user) {
        // Save current user
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Show success message
        alert(`Welcome back, ${user.name}!`);
        
        // Redirect
        redirectToDashboard(userType);
    } else {
        alert('Invalid email or password. Try demo@demo.com / pass123');
    }
});

// Handle Register
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const regNumber = document.getElementById('regNumber').value;
    const userType = document.getElementById('regUserType').value;
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user exists
    if (users.find(u => u.email === email)) {
        alert('User already exists!');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        regNumber: regNumber,
        userType: userType,
        clearanceStatus: {
            finance: 'pending',
            library: 'pending',
            sports: 'pending',
            academics: 'pending'
        }
    };
    
    // Save to database
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registration successful! Please login.');
    showLoginModal();
    closeModal('registerModal');
});

// Redirect based on user type
function redirectToDashboard(userType) {
    if (userType === 'student') {
        window.location.href = 'student-dashboard.html';
    } else if (userType === 'admin') {
        window.location.href = 'admin-panel.html';
    }
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

function showRegisterModal() {
    document.getElementById('registerModal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}