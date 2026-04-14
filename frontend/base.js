const BASE_URL = 'http://127.0.0.1:8000/api/';

function getToken() {
    return localStorage.getItem('token');
}

function setToken(token) {
    localStorage.setItem('token', token);
}

function removeToken() {
    localStorage.removeItem('token');
}

function getHeaders() {
    const token = getToken();
    const headers = {
        'Content-Type': 'application/json'
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
}

function checkAuth() {
    const token = getToken();
    if (!token && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('register.html')) {
        window.location.href = 'login.html';
    }
}

// Simple navbar
document.addEventListener('DOMContentLoaded', () => {
    const navbar = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
            <a class="navbar-brand" href="#">Emp System</a>
            <div class="collapse navbar-collapse">
                <ul class="navbar-nav me-auto">
                    <li class="nav-item"><a class="nav-link" href="form-builder.html">Form Builder</a></li>
                    <li class="nav-item"><a class="nav-link" href="employee.html">Employees</a></li>
                </ul>
                <ul class="navbar-nav">
                    <li class="nav-item" id="logout-nav"><a class="nav-link" href="#" onclick="logout()">Logout</a></li>
                </ul>
            </div>
        </div>
    </nav>
    `;
    if (document.getElementById('navbar-placeholder')) {
        document.getElementById('navbar-placeholder').innerHTML = navbar;
    }
});

function logout() {
    removeToken();
    window.location.href = 'login.html';
}
