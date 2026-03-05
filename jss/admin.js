// Load admin data when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadAdminData();
});

function loadAdminData() {
    // Check if admin is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser || currentUser.userType !== 'admin') {
        window.location.href = 'index.html';
        return;
    }
    
    displayStats();
    displayRequests();
    displayAllStudents();
}

function displayStats() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const students = users.filter(u => u.userType === 'student');
    const pendingRequests = JSON.parse(localStorage.getItem('clearanceRequests')) || [];
    
    const statsGrid = document.getElementById('statsGrid');
    statsGrid.innerHTML = `
        <div class="stat-card">
            <h3>Total Students</h3>
            <p class="stat-number">${students.length}</p>
        </div>
        <div class="stat-card">
            <h3>Pending Requests</h3>
            <p class="stat-number">${pendingRequests.length}</p>
        </div>
        <div class="stat-card">
            <h3>Cleared Today</h3>
            <p class="stat-number">0</p>
        </div>
    `;
}

function displayRequests() {
    const requests = JSON.parse(localStorage.getItem('clearanceRequests')) || [];
    const tbody = document.getElementById('requestsTable');
    
    if (requests.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">No pending requests</td></tr>';
        return;
    }
    
    tbody.innerHTML = requests.filter(r => r.status === 'pending').map(request => `
        <tr>
            <td>${request.studentName}</td>
            <td>${request.regNumber}</td>
            <td>${new Date(request.date).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-small btn-primary" onclick="approveRequest('${request.id}')">Approve</button>
                <button class="btn btn-small btn-outline" onclick="rejectRequest('${request.id}')">Reject</button>
            </td>
        </tr>
    `).join('');
}

function displayAllStudents() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const students = users.filter(u => u.userType === 'student');
    
    const tbody = document.getElementById('studentsTable');
    
    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.name}</td>
            <td>${student.regNumber}</td>
            <td><span class="status-badge ${student.clearanceStatus.finance}">${student.clearanceStatus.finance}</span></td>
            <td><span class="status-badge ${student.clearanceStatus.library}">${student.clearanceStatus.library}</span></td>
            <td><span class="status-badge ${student.clearanceStatus.sports}">${student.clearanceStatus.sports}</span></td>
            <td><span class="status-badge ${student.clearanceStatus.academics}">${student.clearanceStatus.academics}</span></td>
            <td>
                <button class="btn btn-small btn-primary" onclick="updateDepartment('${student.id}', 'finance')">Update</button>
            </td>
        </tr>
    `).join('');
}

function approveRequest(requestId) {
    const requests = JSON.parse(localStorage.getItem('clearanceRequests')) || [];
    const request = requests.find(r => r.id == requestId);
    
    if (request) {
        request.status = 'approved';
        localStorage.setItem('clearanceRequests', JSON.stringify(requests));
        
        alert('Request approved!');
        loadAdminData(); // Refresh the page
    }
}

function rejectRequest(requestId) {
    const requests = JSON.parse(localStorage.getItem('clearanceRequests')) || [];
    const index = requests.findIndex(r => r.id == requestId);
    
    if (index !== -1) {
        requests.splice(index, 1);
        localStorage.setItem('clearanceRequests', JSON.stringify(requests));
        
        alert('Request rejected!');
        loadAdminData(); // Refresh the page
    }
}

function updateDepartment(studentId, department) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const student = users.find(u => u.id === studentId);
    
    if (student) {
        const newStatus = prompt('Enter new status (cleared/pending):', student.clearanceStatus[department]);
        if (newStatus && (newStatus === 'cleared' || newStatus === 'pending')) {
            student.clearanceStatus[department] = newStatus;
            localStorage.setItem('users', JSON.stringify(users));
            loadAdminData(); // Refresh
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}