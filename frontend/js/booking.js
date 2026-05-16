const API = window.API_BASE;

function getToken() {
    return localStorage.getItem('token');
}

if (!getToken()) {
    window.location.href = 'login.html';
}

async function createBooking() {
    const passengerName = document.getElementById('passengerName').value.trim();
    const flightNumber = document.getElementById('flightNumber').value.trim();
    const date = document.getElementById('date').value;
    const msg = document.getElementById('msg');

    msg.textContent = '';
    msg.className = 'message';

    if (!passengerName || !flightNumber || !date) {
        msg.textContent = 'Please fill all fields.';
        msg.classList.add('error');
        return;
    }

    try {
        const res = await fetch(`${API}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ passengerName, flightNumber, date })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message || 'Booking failed.';
            msg.classList.add('error');
            return;
        }

        msg.textContent = 'Booking created successfully.';
        msg.classList.add('success');
        document.getElementById('passengerName').value = '';
        document.getElementById('flightNumber').value = '';
        document.getElementById('date').value = '';
    } catch (err) {
        console.error(err);
        msg.textContent = 'Cannot connect to server. Start backend: cd backend → npm run dev';
        msg.classList.add('error');
    }
}
