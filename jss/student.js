// Load student data when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadStudentData();
});

function loadStudentData() {
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser || currentUser.userType !== 'student') {
        window.location.href = 'index.html';
        return;
    }
    
    // Update welcome message
    document.getElementById('welcomeSection').innerHTML = `
        <h1>Welcome back, ${currentUser.name}! 👋</h1>
        <p>Reg Number: ${currentUser.regNumber}</p>
    `;
    
    // Get latest user data from database
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);
    
    if (user) {
        displayDepartments(user.clearanceStatus);
        updateProgress(user.clearanceStatus);
    }
}

function displayDepartments(status) {
    const departments = [
        { name: 'Finance', key: 'finance', icon: 'fa-coins' },
        { name: 'Library', key: 'library', icon: 'fa-book' },
        { name: 'Sports', key: 'sports', icon: 'fa-futbol' },
        { name: 'Academics', key: 'academics', icon: 'fa-graduation-cap' }
    ];
    
    const grid = document.getElementById('departmentGrid');
    grid.innerHTML = '';
    
    departments.forEach(dept => {
        const statusValue = status[dept.key];
        const card = document.createElement('div');
        card.className = `department-card ${statusValue}`;
        card.innerHTML = `
            <div class="card-header">
                <i class="fas ${dept.icon}"></i>
                <h3>${dept.name}</h3>
                <span class="status-badge ${statusValue}">${statusValue}</span>
            </div>
            <div class="card-body">
                ${getStatusMessage(dept.key, statusValue)}
            </div>
        `;
        grid.appendChild(card);
    });
}

function getStatusMessage(department, status) {
    if (status === 'cleared') {
        return '<p>✓ All requirements met</p>';
    } else if (status === 'pending') {
        if (department === 'finance') {
            return '<p class="warning">⚠ Outstanding fees: KES 15,000</p>';
        } else if (department === 'library') {
            return '<p class="warning">⚠ 2 books not returned</p>';
        } else if (department === 'sports') {
            return '<p class="warning">⚠ Jersey #10 not returned</p>';
        } else {
            return '<p>Pending other departments</p>';
        }
    }
}

function updateProgress(status) {
    const cleared = Object.values(status).filter(s => s === 'cleared').length;
    const percentage = (cleared / 4) * 100;
    
    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `${cleared}/4 Departments Cleared`;
    
    // Enable/disable request button
    const requestBtn = document.getElementById('requestBtn');
    if (cleared === 4) {
        requestBtn.disabled = false;
    }
}

function requestClearance() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Create clearance request
    const requests = JSON.parse(localStorage.getItem('clearanceRequests')) || [];
    requests.push({
        id: Date.now(),
        studentId: currentUser.id,
        studentName: currentUser.name,
        regNumber: currentUser.regNumber,
        date: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('clearanceRequests', JSON.stringify(requests));
    
    alert('Clearance request submitted! Admin will review it.');
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}