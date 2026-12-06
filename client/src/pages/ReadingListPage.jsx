import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();
  const [feedback, setFeedback] = useState('');
  const [submittingId, setSubmittingId] = useState(null);
  const navigate = useNavigate();

  const handleBorrowRequest = async (book) => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    setSubmittingId(book.id);
    setFeedback('');

    try {
      const res = await fetch(`${API_URL}/borrow-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookId: book.id }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Could not create borrow request');
      }

      removeBook(book.id);
      setFeedback(`Borrow request submitted for "${book.title}".`);
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <div className="reading-list-page">
      <div className="page-header-row">
        <h1>My Reading List ({items.length})</h1>
        {items.length > 0 && (
          <button type="button" onClick={clearList} className="clear-btn">
            Clear All
          </button>
        )}
      </div>

      {feedback && <div className="state-box success-box">{feedback}</div>}

      {items.length === 0 ? (
        <div className="state-box">
          <p>Your reading list is empty.</p>
          <Link to="/" className="details-link">
            Browse Catalog →
          </Link>
        </div>
      ) : (
        <ul className="reading-list">
          {items.map((book) => (
            <li key={book.id} className="reading-list-item">
              <div>
                <Link to={`/books/${book.id}`} className="book-title-link">
                  {book.title}
                </Link>
                <p className="book-author">by {book.author}</p>
              </div>
              <div className="filter-group">
                <button
                  type="button"
                  disabled={submittingId === book.id}
                  onClick={() => handleBorrowRequest(book)}
                  className="primary-btn"
                >
                  {submittingId === book.id ? 'Requesting...' : 'Request Borrow'}
                </button>
                <button
                  type="button"
                  onClick={() => removeBook(book.id)}
                  className="secondary-btn"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}