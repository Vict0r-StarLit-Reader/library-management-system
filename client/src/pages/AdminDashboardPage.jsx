import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AdminDashboardPage() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchAdminData = async () => {
    setError('');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [reqRes, bookRes] = await Promise.all([
        fetch(`${API_URL}/borrow-requests`, { headers }),
        fetch(`${API_URL}/bookings`, { headers }),
      ]);

      if (!reqRes.ok || !bookRes.ok) {
        throw new Error('Librarian role required to view admin routes.');
      }

      setRequests(await reqRes.json());
      setBookings(await bookRes.json());
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/borrow-requests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error('Failed to update status');
      await fetchAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Librarian Admin Dashboard</h1>
      {error && <div className="state-box error-box">{error}</div>}

      <h2>Borrow Requests</h2>
      <ul className="reading-list">
        {requests.map((r) => (
          <li key={r.id} className="reading-list-item">
            <div>
              <strong>{r.book?.title}</strong> — Patron: {r.user?.name} ({r.user?.email})
              <p className="book-author">
                Status: <strong>{r.status}</strong> | Fine: ${r.fineAmount?.toFixed(2)}
              </p>
            </div>
            <div className="filter-group">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => handleStatusChange(r.id, 'APPROVED')}
              >
                Approve
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => handleStatusChange(r.id, 'RETURNED')}
              >
                Mark Returned
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => handleStatusChange(r.id, 'REJECTED')}
              >
                Reject
              </button>
            </div>
          </li>
        ))}
      </ul>

      <h2 style={{ marginTop: '2rem' }}>Space Bookings</h2>
      <ul className="reading-list">
        {bookings.map((b) => (
          <li key={b.id} className="reading-list-item">
            <div>
              <strong>{b.space?.name || `Space #${b.spaceId}`}</strong> — {b.date} ({b.startTime} – {b.endTime})
              <p className="book-author">
                Booked by: {b.user?.name} ({b.user?.email}) | Status: {b.status}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}