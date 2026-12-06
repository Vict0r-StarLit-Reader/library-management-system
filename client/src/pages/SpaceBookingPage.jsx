import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const DEFAULT_SPACES = [
  { id: 1, name: 'Quiet Study Pod A (Capacity: 1)' },
  { id: 2, name: 'Collaborative Group Room B (Capacity: 6)' },
  { id: 3, name: 'Media & Research Lab C (Capacity: 4)' },
  { id: 4, name: 'Main Reading Hall Desk 12 (Capacity: 1)' },
];

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState(DEFAULT_SPACES);
  const [spaceId, setSpaceId] = useState('1');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('11:00');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchSpaces() {
      try {
        const res = await fetch(`${API_URL}/spaces`);
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : data.data ?? [];
          if (list.length > 0) {
            setSpaces(list);
            setSpaceId(String(list[0].id));
          }
        }
      } catch {
        // Keep default spaces if /spaces endpoint isn't wired yet
      }
    }
    fetchSpaces();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (endTime <= startTime) {
      setStatus({ type: 'error', message: 'End time must be after start time.' });
      return;
    }

    setSubmitting(true);
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          spaceId: Number(spaceId),
          date,
          startTime,
          endTime,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Booking request failed (${res.status})`);
      }

      const selectedSpace = spaces.find((s) => String(s.id) === String(spaceId));
      setStatus({
        type: 'success',
        message: `Booking confirmed for ${selectedSpace?.name || 'Space'} on ${date} (${startTime} – ${endTime}).`,
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to submit booking right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>Book a Study Space</h1>
      <p className="subtitle">Reserve a room or quiet desk using your library account.</p>

      {status.message && (
        <div
          className={`state-box ${status.type === 'error' ? 'error-box' : 'success-box'}`}
          role="alert"
        >
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          <span>Select Space</span>
          <select
            name="spaceId"
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
            required
          >
            {spaces.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Date</span>
          <input
            type="date"
            name="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <div className="time-row">
          <label>
            <span>Start Time</span>
            <input
              type="time"
              name="startTime"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </label>

          <label>
            <span>End Time</span>
            <input
              type="time"
              name="endTime"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </label>
        </div>

        <button type="submit" disabled={submitting} className="primary-btn">
          {submitting ? 'Submitting...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}