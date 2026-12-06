import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/books/${id}`);
        if (!res.ok) {
          throw new Error(
            res.status === 404 ? 'Book not found.' : `Error (${res.status})`,
          );
        }
        const data = await res.json();
        setBook(data);
      } catch (err) {
        setError(err.message || 'Failed to load book details.');
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="detail-card skeleton-card">
        <div className="skeleton-line short" />
        <div className="skeleton-line title" />
        <div className="skeleton-line medium" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="state-box error-box">
        <p>{error || 'Book not found.'}</p>
        <Link to="/" className="back-link">
          ← Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <article className="detail-card">
      <Link to="/" className="back-link">
        ← Back to Catalog
      </Link>

      <div className="detail-header">
        <span className="genre-badge">{book.genre?.name ?? 'General'}</span>
        <h1>{book.title}</h1>
        <p className="detail-author">by {book.author}</p>
      </div>

      <dl className="detail-meta">
        <div>
          <dt>ISBN</dt>
          <dd>{book.isbn || 'N/A'}</dd>
        </div>
        <div>
          <dt>Total Copies</dt>
          <dd>{book.totalCopies ?? 'N/A'}</dd>
        </div>
        <div>
          <dt>Genre</dt>
          <dd>{book.genre?.name ?? 'Uncategorized'}</dd>
        </div>
      </dl>
    </article>
  );
}