const API = window.API_BASE || 'http://localhost:5000/api';

async function login() {
    const msg = document.getElementById('msg');

    if (window.location.protocol === 'file:') {
        msg.textContent = 'Open http://localhost:3000/login.html — run: cd frontend → npm start';
        msg.classList.add('error');
        return;
    }
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    msg.textContent = '';
    msg.className = 'message';

    if (!email || !password) {
        msg.textContent = 'Please enter email and password.';
        msg.classList.add('error');
        return;
    }

    try {
        const res = await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message || data.error || 'Login failed.';
            msg.classList.add('error');
            return;
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'dashboard.html';
    } catch (err) {
        console.error(err);
        msg.textContent = 'Cannot connect to server. Run backend: cd backend → npm run dev';
        msg.classList.add('error');
    }
}
