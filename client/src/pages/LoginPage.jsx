import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { items, mergeList } = useReadingList();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Invalid email or password');
      }

      const token = data.access_token || data.token;
      localStorage.setItem('token', token);
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      // Stretch task: merge guest reading list with any account-specific saved list
      const userListKey = `library_reading_list_${email.toLowerCase()}`;
      const savedAccountList = JSON.parse(localStorage.getItem(userListKey) || '[]');
      if (savedAccountList.length > 0) {
        mergeList(savedAccountList);
      }
      const combined = [
        ...items,
        ...savedAccountList.filter((b) => !items.some((i) => i.id === b.id)),
      ];
      localStorage.setItem(userListKey, JSON.stringify(combined));

      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>Sign In</h1>
      <p className="subtitle">Access your reading list, borrow books, and reserve study spaces.</p>

      {error && (
        <div className="state-box error-box" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          <span>Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="patron@library.edu"
          />
        </label>

        <label>
          <span>Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>

        <button type="submit" disabled={loading} className="primary-btn">
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>

      <p className="form-footer">
        Don&apos;t have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}