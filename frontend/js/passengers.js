const API = window.API_BASE;

const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'login.html';
}

async function addPassenger() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const passportId = document.getElementById('passportId').value.trim();
    const msg = document.getElementById('msg');

    msg.textContent = '';
    msg.className = 'message';

    if (!name) {
        msg.textContent = 'Name is required.';
        msg.classList.add('error');
        return;
    }

    try {
        const res = await fetch(`${API}/passengers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name, email, phone, passportId })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message || 'Failed to add passenger.';
            msg.classList.add('error');
            return;
        }

        msg.textContent = 'Passenger added successfully.';
        msg.classList.add('success');
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('passportId').value = '';
        loadPassengers();
    } catch {
        msg.textContent = 'Cannot connect to server.';
        msg.classList.add('error');
    }
}

async function loadPassengers() {
    const list = document.getElementById('passengerList');

    try {
        const res = await fetch(`${API}/passengers`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const passengers = await res.json();

        if (!res.ok || !Array.isArray(passengers)) {
            list.innerHTML = '<li>Could not load passengers.</li>';
            return;
        }

        if (passengers.length === 0) {
            list.innerHTML = '<li>No passengers yet.</li>';
            return;
        }

        list.innerHTML = passengers.map((p) =>
            `<li>${p.name} — ${p.email || 'N/A'} — ${p.phone || 'N/A'}</li>`
        ).join('');
    } catch {
        list.innerHTML = '<li>Server unavailable.</li>';
    }
}

loadPassengers();
