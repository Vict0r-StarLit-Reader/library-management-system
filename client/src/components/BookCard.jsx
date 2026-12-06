import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function BookCard({ book }) {
  const { items, addBook, removeBook } = useReadingList();
  const isSaved = items.some((item) => item.id === book.id);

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

      <div className="card-actions">
        <Link to={`/books/${book.id}`} className="details-link">
          View Details →
        </Link>
        <button
          type="button"
          onClick={() => (isSaved ? removeBook(book.id) : addBook(book))}
          className={isSaved ? 'secondary-btn saved' : 'secondary-btn'}
        >
          {isSaved ? 'Remove' : '+ Reading List'}
        </button>
      </div>
    </article>
  );
}