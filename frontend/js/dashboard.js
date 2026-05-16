const API = window.API_BASE;

const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

if (!token) {
    window.location.href = 'login.html';
}

if (user) {
    document.getElementById('welcome').textContent =
        `Welcome, ${user.name || user.email} (${user.role})`;
}

async function loadBookings() {
    const list = document.getElementById('bookingList');

    try {
        const res = await fetch(`${API}/bookings`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const bookings = await res.json();

        if (!res.ok || !Array.isArray(bookings)) {
            list.innerHTML = '<li>Could not load bookings.</li>';
            return;
        }

        if (bookings.length === 0) {
            list.innerHTML = '<li>No bookings yet.</li>';
            return;
        }

        list.innerHTML = bookings.map((b) => {
            const d = new Date(b.date).toLocaleDateString();
            return `<li>${b.passengerName} — ${b.flightNumber} (${d})</li>`;
        }).join('');
    } catch {
        list.innerHTML = '<li>Server unavailable.</li>';
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

loadBookings();
