import { useEffect, useMemo, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookGrid({ genreId, search, sortBy = 'title' }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);
        params.set('limit', '50');

        const query = params.toString();
        const url = `${API_URL}/books${query ? `?${query}` : ''}`;

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Failed to fetch books (${res.status})`);
        }

        const payload = await res.json();
        const items = Array.isArray(payload) ? payload : payload.data ?? [];
        setBooks(items);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load books.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
    return () => controller.abort();
  }, [genreId, search]);

  const sortedBooks = useMemo(() => {
    const copy = [...books];
    copy.sort((a, b) => {
      const valA = (a[sortBy] || '').toLowerCase();
      const valB = (b[sortBy] || '').toLowerCase();
      return valA.localeCompare(valB);
    });
    return copy;
  }, [books, sortBy]);

  if (loading) {
    return (
      <div className="book-grid" aria-busy="true">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="book-card skeleton-card">
            <div className="skeleton-line short" />
            <div className="skeleton-line title" />
            <div className="skeleton-line medium" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box error-box" role="alert">
        <p>Error loading catalog: {error}</p>
      </div>
    );
  }

  if (sortedBooks.length === 0) {
    return (
      <div className="state-box empty-box">
        <p>No books matched your current search or genre filter.</p>
      </div>
    );
  }

  return (
    <section className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}