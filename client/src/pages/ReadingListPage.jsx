import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();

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
              <button
                type="button"
                onClick={() => removeBook(book.id)}
                className="secondary-btn"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}