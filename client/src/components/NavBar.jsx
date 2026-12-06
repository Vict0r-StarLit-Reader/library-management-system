import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { count } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="topbar">
      <nav className="nav-container">
        <Link to="/" className="brand">
          Library Catalog
        </Link>

        <div className="nav-links">
          <Link to="/">Catalog</Link>
          <Link to="/reading-list" className="reading-list-link">
            Reading List <span className="count-badge">{count}</span>
          </Link>
          <Link to="/book-space">Book a Space</Link>

          {token ? (
            <button type="button" onClick={handleLogout} className="nav-btn">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="nav-btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}