import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-card-header">
        <span className="genre-badge">{book.genre?.name ?? 'General'}</span>
        {typeof book.totalCopies === 'number' && (
          <span className="copies-badge">{book.totalCopies} copies</span>
        )}
      </div>

      <h3 className="book-title">
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h3>
      <p className="book-author">by {book.author}</p>

      {book.isbn && <p className="book-isbn">ISBN: {book.isbn}</p>}

      <Link to={`/books/${book.id}`} className="details-link">
        View Details →
      </Link>
    </article>
  );
}