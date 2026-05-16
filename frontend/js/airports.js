const API = window.API_BASE;

const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'login.html';
}

async function addAirport() {
    const name = document.getElementById('name').value.trim();
    const city = document.getElementById('city').value.trim();
    const country = document.getElementById('country').value.trim();
    const code = document.getElementById('code').value.trim();
    const msg = document.getElementById('msg');

    msg.textContent = '';
    msg.className = 'message';

    if (!name || !city || !country) {
        msg.textContent = 'Name, city, and country are required.';
        msg.classList.add('error');
        return;
    }

    try {
        const res = await fetch(`${API}/airports`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name, city, country, code })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message || 'Failed to add airport.';
            msg.classList.add('error');
            return;
        }

        msg.textContent = 'Airport added successfully.';
        msg.classList.add('success');
        document.getElementById('name').value = '';
        document.getElementById('city').value = '';
        document.getElementById('country').value = '';
        document.getElementById('code').value = '';
        loadAirports();
    } catch {
        msg.textContent = 'Cannot connect to server.';
        msg.classList.add('error');
    }
}

async function loadAirports() {
    const list = document.getElementById('airportList');

    try {
        const res = await fetch(`${API}/airports`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const airports = await res.json();

        if (!res.ok || !Array.isArray(airports)) {
            list.innerHTML = '<li>Could not load airports.</li>';
            return;
        }

        if (airports.length === 0) {
            list.innerHTML = '<li>No airports yet.</li>';
            return;
        }

        list.innerHTML = airports.map((a) => {
            const code = a.code ? ` (${a.code})` : '';
            return `<li>${a.name}${code} — ${a.city}, ${a.country}</li>`;
        }).join('');
    } catch {
        list.innerHTML = '<li>Server unavailable.</li>';
    }
}

loadAirports();
